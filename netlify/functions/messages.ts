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

      // Verify user owns this contact
      const contact = await db.collection('contacts').findOne({
        _id: new ObjectId(contactId),
        adminId: userId
      });

      if (!contact) {
        return errorResponse('Contact not found', 404);
      }

      const newMessage = {
        contactId,
        direction: 'outbound',
        body: messageBody,
        timestamp: Date.now(),
        status: 'sent',
        senderMemberId: userId,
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
