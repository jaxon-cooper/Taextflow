import { getDatabase } from '../lib/db';
import { successResponse, errorResponse, corsResponse, generateId } from '../lib/utils';
import { ObjectId } from 'mongodb';

const AVAILABLE_NUMBERS = [
  { id: 'n1', phoneNumber: '+12025550101', friendlyName: '(202) 555-0101', cost: 1.00, region: 'US' },
  { id: 'n2', phoneNumber: '+12025550102', friendlyName: '(202) 555-0102', cost: 1.00, region: 'US' },
  { id: 'n3', phoneNumber: '+447700900077', friendlyName: '+44 7700 900077', cost: 2.50, region: 'UK' },
  { id: 'n4', phoneNumber: '+61491570006', friendlyName: '+61 491 570 006', cost: 4.00, region: 'AU' },
  { id: 'n5', phoneNumber: '+15550199888', friendlyName: '(555) 019-9888', cost: 1.00, region: 'US' },
  { id: 'n6', phoneNumber: '+15550199999', friendlyName: '(555) 019-9999', cost: 5.00, region: 'US' },
];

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

    // Get user for wallet check
    const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });
    if (!user) {
      return errorResponse('User not found', 404);
    }

    // Get available numbers
    if (event.httpMethod === 'GET' && event.path?.includes('available')) {
      const boughtNumbers = await db.collection('numbers').find({ adminId: userId }).toArray();
      const boughtIds = boughtNumbers.map(n => n.id);
      const available = AVAILABLE_NUMBERS.filter(n => !boughtIds.includes(n.id));

      return successResponse(available);
    }

    // Get user's numbers
    if (event.httpMethod === 'GET') {
      // Determine admin ID (if member, use their admin, otherwise use themselves)
      const adminId = user.role === 'ADMIN' ? userId : user.adminId;

      let query: any = { adminId };

      // If team member, only show numbers assigned to them
      if (user.role === 'MEMBER') {
        query.assignedToMemberId = userId;
      }

      const numbers = await db.collection('numbers').find(query).toArray();

      return successResponse(numbers.map(n => ({
        ...n,
        id: n._id.toString(),
        _id: undefined
      })));
    }

    const body = event.body ? JSON.parse(event.body) : {};

    // Buy number
    if (event.httpMethod === 'POST' && body.action === 'buy') {
      const { numberId } = body;

      const numberToBuy = AVAILABLE_NUMBERS.find(n => n.id === numberId);
      if (!numberToBuy) {
        return errorResponse('Number not found', 404);
      }

      if ((user.walletBalance || 0) < numberToBuy.cost) {
        return errorResponse('Insufficient wallet balance', 400);
      }

      const newNumber = {
        ...numberToBuy,
        adminId: userId,
        purchasedAt: new Date(),
        assignedToMemberId: null
      };

      const result = await db.collection('numbers').insertOne(newNumber);

      // Deduct from wallet
      await db.collection('users').updateOne(
        { _id: new ObjectId(userId) },
        { $inc: { walletBalance: -numberToBuy.cost } }
      );

      // Record transaction
      await db.collection('transactions').insertOne({
        adminId: userId,
        type: 'purchase',
        amount: numberToBuy.cost,
        date: new Date(),
        description: `Purchased Number ${numberToBuy.friendlyName}`,
        status: 'completed'
      });

      return successResponse({
        ...newNumber,
        id: result.insertedId.toString(),
        _id: undefined
      }, 201);
    }

    // Assign number to team member
    if (event.httpMethod === 'PUT') {
      const numberId = event.path?.split('/').pop();
      const { memberId } = body;

      const number = await db.collection('numbers').findOne({
        _id: new ObjectId(numberId),
        adminId: userId
      });

      if (!number) {
        return errorResponse('Number not found', 404);
      }

      // Verify member exists and belongs to this admin
      if (memberId) {
        const member = await db.collection('users').findOne({
          _id: new ObjectId(memberId),
          adminId: userId
        });

        if (!member) {
          return errorResponse('Team member not found', 404);
        }
      }

      await db.collection('numbers').updateOne(
        { _id: new ObjectId(numberId) },
        { $set: { assignedToMemberId: memberId || null } }
      );

      return successResponse({ id: numberId });
    }

    return errorResponse('Invalid request', 400);
  } catch (error) {
    console.error('Numbers error:', error);
    return errorResponse('Internal server error', 500);
  }
};
