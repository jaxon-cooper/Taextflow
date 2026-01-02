import { getDatabase } from '../lib/db';
import { successResponse, errorResponse, corsResponse } from '../lib/utils';
import { ObjectId } from 'mongodb';
import twilio from 'twilio';

export default async (event: any, context: any) => {
  if (event.httpMethod === 'OPTIONS') {
    return corsResponse();
  }

  try {
    const db = await getDatabase();
    const userId = event.headers?.['x-user-id'];

    if (!userId) {
      return errorResponse('Unauthorized', 401);
    }

    const body = event.body ? JSON.parse(event.body) : {};

    // Save Twilio credentials to organization
    if (event.httpMethod === 'POST' && body.action === 'save-credentials') {
      const { accountSid, authToken } = body;

      if (!accountSid || !authToken) {
        return errorResponse('Account SID and Auth Token are required', 400);
      }

      try {
        // Get user to find their organization
        const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });
        if (!user) {
          return errorResponse('User not found', 404);
        }

        // Only admin can save credentials
        if (user.role !== 'ADMIN') {
          return errorResponse('Only admins can connect Twilio', 403);
        }

        // Verify credentials by making a test API call
        const client = twilio(accountSid, authToken);
        await client.api.accounts(accountSid).fetch();

        // Save credentials to organization (shared across team)
        await db.collection('organizations').updateOne(
          { adminId: userId },
          {
            $set: {
              twilioAccountSid: accountSid,
              twilioAuthToken: authToken,
              twilioConnectedAt: new Date(),
            },
          }
        );

        return successResponse({ message: 'Twilio credentials saved successfully for your team' });
      } catch (err: any) {
        return errorResponse('Invalid Twilio credentials: ' + err.message, 400);
      }
    }

    // Get Twilio account info (balance, usage, etc.)
    if (event.httpMethod === 'GET' && event.path?.includes('account')) {
      const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

      if (!user) {
        return errorResponse('User not found', 404);
      }

      // Get organization (admin's org) - either user's own or their admin's
      const adminId = user.role === 'ADMIN' ? userId : user.adminId;
      const org = await db.collection('organizations').findOne({ adminId });

      if (!org || !org.twilioAccountSid || !org.twilioAuthToken) {
        return errorResponse('Twilio not connected', 400);
      }

      try {
        const client = twilio(org.twilioAccountSid, org.twilioAuthToken);
        const account = await client.api.accounts(org.twilioAccountSid).fetch();

        // Fetch balance information
        const balance = await client.api.accounts(org.twilioAccountSid).balance.fetch();

        return successResponse({
          accountSid: account.sid,
          accountName: account.friendlyName,
          balance: parseFloat(balance.balance as any),
          currency: balance.currency,
          connected: true,
          status: account.status,
        });
      } catch (err: any) {
        return errorResponse('Failed to fetch Twilio account info: ' + err.message, 500);
      }
    }

    // Get available phone numbers
    if (event.httpMethod === 'GET' && event.path?.includes('available-numbers')) {
      const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

      if (!user) {
        return errorResponse('User not found', 404);
      }

      // Get admin's organization credentials
      const adminId = user.role === 'ADMIN' ? userId : user.adminId;
      const org = await db.collection('organizations').findOne({ adminId });

      if (!org || !org.twilioAccountSid || !org.twilioAuthToken) {
        return errorResponse('Twilio not connected', 400);
      }

      const country = event.queryStringParameters?.country || 'US';
      const state = event.queryStringParameters?.state;

      try {
        const client = twilio(org.twilioAccountSid, org.twilioAuthToken);

        // Get available phone numbers with proper parameters
        const searchOptions: any = {
          areaCode: null,
          contains: null
        };

        // Use state for US/CA, otherwise just country
        if (state && (country === 'US' || country === 'CA')) {
          searchOptions.excludeAllAddressRequired = true;
        }

        const numbers = await client.availablePhoneNumbers.list(country);

        if (!numbers || numbers.length === 0) {
          return successResponse([]);
        }

        // Filter based on state if provided
        let results = numbers;

        if (state && (country === 'US' || country === 'CA')) {
          results = results.filter((n: any) => {
            if (n.local && n.local.phoneNumbers) {
              return n.local.phoneNumbers.some((num: any) => num.region === state);
            }
            return false;
          });
        }

        const availableNumbers: any[] = [];

        // Get local numbers first
        for (const numberSet of results) {
          if (numberSet.local && numberSet.local.phoneNumbers) {
            const filtered = state && (country === 'US' || country === 'CA')
              ? numberSet.local.phoneNumbers.filter((num: any) => num.region === state)
              : numberSet.local.phoneNumbers;

            filtered.slice(0, 5).forEach((num: any) => {
              availableNumbers.push({
                id: num.phoneNumber,
                phoneNumber: num.phoneNumber,
                friendlyName: num.friendlyName,
                cost: 1.0,
                region: country,
                state: num.region || state || null,
                isoCountry: num.isoCountry,
                capabilities: num.capabilities,
              });
            });
          }
        }

        return successResponse(availableNumbers.slice(0, 10));
      } catch (err: any) {
        console.error('Twilio error:', err);
        return errorResponse('Failed to fetch available numbers: ' + err.message, 500);
      }
    }

    // Purchase a phone number
    if (event.httpMethod === 'POST' && body.action === 'purchase-number') {
      const { phoneNumber } = body;

      if (!phoneNumber) {
        return errorResponse('Phone number is required', 400);
      }

      const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

      if (!user) {
        return errorResponse('User not found', 404);
      }

      // Only admin can purchase numbers
      if (user.role !== 'ADMIN') {
        return errorResponse('Only admins can purchase numbers', 403);
      }

      const org = await db.collection('organizations').findOne({ adminId: userId });

      if (!org || !org.twilioAccountSid || !org.twilioAuthToken) {
        return errorResponse('Twilio not connected', 400);
      }

      try {
        const client = twilio(org.twilioAccountSid, org.twilioAuthToken);

        // Purchase the phone number
        const incomingPhoneNumber = await client.incomingPhoneNumbers.create({
          phoneNumber: phoneNumber,
          smsUrl: `${process.env.SITE_URL || 'http://localhost:3000'}/.netlify/functions/messages?webhook=sms`,
          smsMethod: 'POST',
          voiceUrl: `${process.env.SITE_URL || 'http://localhost:3000'}/.netlify/functions/messages?webhook=voice`,
          voiceMethod: 'POST',
        });

        // Save to database
        const savedNumber = {
          twilioSid: incomingPhoneNumber.sid,
          phoneNumber: incomingPhoneNumber.phoneNumber,
          friendlyName: incomingPhoneNumber.friendlyName,
          adminId: userId,
          organizationId: user.organizationId,
          status: 'active',
          purchasedAt: new Date(),
          assignedToMemberId: null,
        };

        const result = await db.collection('numbers').insertOne(savedNumber);

        return successResponse({
          ...savedNumber,
          id: result.insertedId.toString(),
        }, 201);
      } catch (err: any) {
        return errorResponse('Failed to purchase number: ' + err.message, 400);
      }
    }

    // Get Twilio usage/transactions
    if (event.httpMethod === 'GET' && event.path?.includes('usage')) {
      const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

      if (!user) {
        return errorResponse('User not found', 404);
      }

      // Get admin's organization
      const adminId = user.role === 'ADMIN' ? userId : user.adminId;
      const org = await db.collection('organizations').findOne({ adminId });

      if (!org || !org.twilioAccountSid || !org.twilioAuthToken) {
        return errorResponse('Twilio not connected', 400);
      }

      try {
        const client = twilio(org.twilioAccountSid, org.twilioAuthToken);

        // Fetch usage records
        const usageRecords = await client.usage.records.list({ limit: 50 });

        const transactions = usageRecords.map((record: any) => ({
          id: record.accountSid + '_' + record.category + '_' + record.startDate,
          category: record.category,
          description: record.category,
          price: parseFloat(record.price as any) || 0,
          quantity: parseFloat(record.quantity as any) || 0,
          unit: record.unit,
          date: new Date(record.startDate),
          type: 'usage',
        }));

        return successResponse(transactions.reverse());
      } catch (err: any) {
        return errorResponse('Failed to fetch usage data: ' + err.message, 500);
      }
    }

    // Check if Twilio is connected
    if (event.httpMethod === 'GET' && event.path?.includes('connected')) {
      const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

      if (!user) {
        return errorResponse('User not found', 404);
      }

      // Get organization - admin's org or their admin's org
      const adminId = user.role === 'ADMIN' ? userId : user.adminId;
      const org = await db.collection('organizations').findOne({ adminId });

      return successResponse({
        connected: !!(org?.twilioAccountSid && org?.twilioAuthToken),
        accountSid: org?.twilioAccountSid || null,
      });
    }

    return errorResponse('Invalid request', 400);
  } catch (error) {
    console.error('Twilio error:', error);
    return errorResponse('Internal server error', 500);
  }
};
