import { Handler, HandlerContext } from '@netlify/functions';
import { getDatabase } from '../lib/db';
import { successResponse, errorResponse, corsResponse } from '../lib/utils';
import { ObjectId } from 'mongodb';

export const handler: Handler = async (event: any, context: HandlerContext) => {
  if (event.httpMethod === 'OPTIONS') {
    return corsResponse();
  }

  try {
    const db = await getDatabase();
    const userId = event.headers?.['x-user-id'];

    if (!userId) {
      return errorResponse('Unauthorized', 401);
    }

    // Get balance
    if (event.httpMethod === 'GET' && event.path?.includes('balance')) {
      const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

      if (!user) {
        return errorResponse('User not found', 404);
      }

      return successResponse({ balance: user.walletBalance || 0 });
    }

    // Get transactions
    if (event.httpMethod === 'GET') {
      const transactions = await db
        .collection('transactions')
        .find({ adminId: userId })
        .sort({ date: -1 })
        .toArray();

      return successResponse(transactions.map(t => ({
        ...t,
        id: t._id.toString(),
        _id: undefined
      })));
    }

    const body = event.body ? JSON.parse(event.body) : {};

    // Deposit funds
    if (event.httpMethod === 'POST' && body.action === 'deposit') {
      const { amount } = body;

      if (!amount || amount <= 0) {
        return errorResponse('Amount must be greater than 0', 400);
      }

      const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });
      if (!user) {
        return errorResponse('User not found', 404);
      }

      // Update wallet
      await db.collection('users').updateOne(
        { _id: new ObjectId(userId) },
        { $inc: { walletBalance: amount } }
      );

      // Record transaction
      const transaction = {
        adminId: userId,
        type: 'deposit',
        amount,
        date: new Date(),
        description: 'Wallet Deposit',
        status: 'completed'
      };

      const result = await db.collection('transactions').insertOne(transaction);

      return successResponse({
        ...transaction,
        id: result.insertedId.toString(),
        _id: undefined
      }, 201);
    }

    return errorResponse('Invalid request', 400);
  } catch (error) {
    console.error('Wallet error:', error);
    return errorResponse('Internal server error', 500);
  }
};
