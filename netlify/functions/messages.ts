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

    // Handle incoming SMS from Twilio webhook
    if (event.httpMethod === 'POST' && event.queryStringParameters?.webhook === 'sms') {
      const body = new URLSearchParams(event.body);
      const fromNumber = body.get('From');
      const toNumber = body.get('To');
      const messageBody = body.get('Body');
      const messageSid = body.get('MessageSid');

      if (!fromNumber || !toNumber || !messageBody) {
        return {
          statusCode: 400,
          body: 'Missing SMS data'
        };
      }

      // Find the number (by Twilio number) to get the admin
      const twilioNumber = await db.collection('numbers').findOne({
        phoneNumber: toNumber
      });

      if (!twilioNumber) {
        // Number not in our system, ignore
        return {
          statusCode: 200,
          body: 'OK'
        };
      }

      const adminId = twilioNumber.adminId;

      // Find or create contact for this phone number
      let contact = await db.collection('contacts').findOne({
        adminId,
        phoneNumber: fromNumber
      });

      if (!contact) {
        // Create new contact
        const newContact = {
          phoneNumber: fromNumber,
          name: fromNumber,
          adminId,
          isPinned: false,
          folder: 'general',
          lastMessageTime: Date.now(),
          lastMessagePreview: messageBody,
          unreadCount: 1,
          createdAt: new Date()
        };

        const contactResult = await db.collection('contacts').insertOne(newContact);
        contact = { ...newContact, _id: contactResult.insertedId };
      }

      // Save the incoming message
      const incomingMsg = {
        contactId: contact._id.toString(),
        direction: 'inbound',
        body: messageBody,
        timestamp: Date.now(),
        status: 'delivered',
        twilioSid: messageSid,
        createdAt: new Date()
      };

      await db.collection('messages').insertOne(incomingMsg);

      // Update contact with latest message
      await db.collection('contacts').updateOne(
        { _id: contact._id },
        {
          $set: {
            lastMessageTime: incomingMsg.timestamp,
            lastMessagePreview: messageBody
          },
          $inc: { unreadCount: 1 }
        }
      );

      // Return Twilio webhook response
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/xml' },
        body: '<?xml version="1.0" encoding="UTF-8"?><Response></Response>'
      };
    }

    const userId = event.headers?.['x-user-id'];

    if (!userId) {
      return errorResponse('Unauthorized', 401);
    }

    // Get messages for a contact
    if (event.httpMethod === 'GET') {
      const contactId = event.queryStringParameters?.contactId;

      if (!contactId) {
        return errorResponse('Contact ID is required', 400);
      }

      // Get user to check their role
      const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });
      if (!user) {
        return errorResponse('User not found', 404);
      }

      // Determine admin ID (if member, use their admin, otherwise use themselves)
      const adminId = user.role === 'ADMIN' ? userId : user.adminId;

      // Verify user can access this contact
      const contact = await db.collection('contacts').findOne({
        _id: new ObjectId(contactId),
        adminId: adminId
      });

      if (!contact) {
        return errorResponse('Contact not found', 404);
      }

      const messages = await db
        .collection('messages')
        .find({ contactId })
        .sort({ timestamp: 1 })
        .toArray();

      return successResponse(messages.map(m => ({
        ...m,
        id: m._id.toString(),
        _id: undefined
      })));
    }

    const body = event.body ? JSON.parse(event.body) : {};

    // Send message
    if (event.httpMethod === 'POST') {
      const { contactId, body: messageBody } = body;

      if (!contactId || !messageBody) {
        return errorResponse('Contact ID and message body are required', 400);
      }

      // Get sender user info
      const sender = await db.collection('users').findOne({ _id: new ObjectId(userId) });
      if (!sender) {
        return errorResponse('User not found', 404);
      }

      // Determine admin ID (if member, use their admin, otherwise use themselves)
      const adminId = sender.role === 'ADMIN' ? userId : sender.adminId;

      // Verify user can access this contact
      const contact = await db.collection('contacts').findOne({
        _id: new ObjectId(contactId),
        adminId: adminId
      });

      if (!contact) {
        return errorResponse('Contact not found', 404);
      }

      // Get admin's organization and Twilio credentials
      const org = await db.collection('organizations').findOne({ adminId });

      let messageStatus = 'sent';
      let twilioSid = null;

      // If Twilio is connected, send actual SMS
      if (org?.twilioAccountSid && org?.twilioAuthToken) {
        try {
          // Get the phone number this message should be sent from
          const senderNumber = await db.collection('numbers').findOne({
            adminId: adminId,
            assignedToMemberId: sender.role === 'MEMBER' ? userId : null
          });

          if (!senderNumber) {
            return errorResponse('No phone number assigned for SMS', 400);
          }

          const client = twilio(org.twilioAccountSid, org.twilioAuthToken);

          // Send SMS via Twilio
          const smsResult = await client.messages.create({
            body: messageBody,
            from: senderNumber.phoneNumber,
            to: contact.phoneNumber
          });

          messageStatus = 'delivered';
          twilioSid = smsResult.sid;
        } catch (err: any) {
          console.error('Failed to send SMS via Twilio:', err.message);
          // Continue to save message even if SMS send fails
          messageStatus = 'failed';
        }
      }

      const newMessage = {
        contactId,
        direction: 'outbound',
        body: messageBody,
        timestamp: Date.now(),
        status: messageStatus,
        senderMemberId: sender.role === 'MEMBER' ? userId : null,
        twilioSid,
        createdAt: new Date()
      };

      const result = await db.collection('messages').insertOne(newMessage);

      // Update contact preview
      await db.collection('contacts').updateOne(
        { _id: new ObjectId(contactId) },
        {
          $set: {
            lastMessageTime: newMessage.timestamp,
            lastMessagePreview: messageBody
          }
        }
      );

      // Simulate incoming response after 2-4 seconds
      setTimeout(async () => {
        try {
          const responses = [
            "Thanks for the update!",
            "Can we schedule a call?",
            "Received.",
            "Not interested right now.",
            "How much does it cost?",
            "Okay, talk soon."
          ];
          const randomResponse = responses[Math.floor(Math.random() * responses.length)];

          const incomingMsg = {
            contactId,
            direction: 'inbound',
            body: randomResponse,
            timestamp: Date.now() + 1000,
            status: 'delivered',
            createdAt: new Date()
          };

          const msgResult = await db.collection('messages').insertOne(incomingMsg);

          // Update contact and increment unread
          await db.collection('contacts').updateOne(
            { _id: new ObjectId(contactId) },
            {
              $set: {
                lastMessageTime: incomingMsg.timestamp,
                lastMessagePreview: randomResponse
              },
              $inc: { unreadCount: 1 }
            }
          );
        } catch (err) {
          console.error('Error simulating response:', err);
        }
      }, 2000 + Math.random() * 2000);

      return successResponse({
        ...newMessage,
        id: result.insertedId.toString(),
        _id: undefined
      }, 201);
    }

    return errorResponse('Invalid request', 400);
  } catch (error) {
    console.error('Messages error:', error);
    return errorResponse('Internal server error', 500);
  }
};
