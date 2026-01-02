import { getDatabase } from '../lib/db';
import { successResponse, errorResponse, corsResponse, generateId } from '../lib/utils';
import { ObjectId } from 'mongodb';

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

    // Get all contacts for user
    if (event.httpMethod === 'GET') {
      // Get user to check their role
      const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });
      if (!user) {
        return errorResponse('User not found', 404);
      }

      // Determine admin ID (if member, use their admin, otherwise use themselves)
      const adminId = user.role === 'ADMIN' ? userId : user.adminId;

      const contacts = await db
        .collection('contacts')
        .find({ adminId })
        .sort({ lastMessageTime: -1 })
        .toArray();

      return successResponse(contacts.map(c => ({
        ...c,
        id: c._id.toString(),
        _id: undefined
      })));
    }

    const body = event.body ? JSON.parse(event.body) : {};

    // Create contact
    if (event.httpMethod === 'POST') {
      const { phoneNumber, name } = body;
      
      if (!phoneNumber) {
        return errorResponse('Phone number is required', 400);
      }

      // Check if contact exists
      const existing = await db.collection('contacts').findOne({ 
        adminId: userId, 
        phoneNumber 
      });

      if (existing) {
        return errorResponse('Contact already exists', 400);
      }

      const newContact = {
        phoneNumber,
        name: name || phoneNumber,
        adminId: userId,
        isPinned: false,
        folder: 'general',
        lastMessageTime: Date.now(),
        lastMessagePreview: 'New contact created',
        unreadCount: 0,
        createdAt: new Date()
      };

      const result = await db.collection('contacts').insertOne(newContact);

      return successResponse({
        ...newContact,
        id: result.insertedId.toString(),
        _id: undefined
      }, 201);
    }

    // Update contact
    if (event.httpMethod === 'PUT') {
      const contactId = event.path?.split('/').pop();
      const { isPinned, folder, name } = body;

      const contact = await db.collection('contacts').findOne({
        _id: new ObjectId(contactId),
        adminId: userId
      });

      if (!contact) {
        return errorResponse('Contact not found', 404);
      }

      const updates: any = {};
      if (isPinned !== undefined) updates.isPinned = isPinned;
      if (folder) updates.folder = folder;
      if (name !== undefined) updates.name = name;

      await db.collection('contacts').updateOne(
        { _id: new ObjectId(contactId) },
        { $set: updates }
      );

      return successResponse({ ...contact, ...updates, id: contactId });
    }

    // Delete contact
    if (event.httpMethod === 'DELETE') {
      const contactId = event.path?.split('/').pop();

      const result = await db.collection('contacts').deleteOne({
        _id: new ObjectId(contactId),
        adminId: userId
      });

      if (result.deletedCount === 0) {
        return errorResponse('Contact not found', 404);
      }

      // Also delete all messages for this contact
      await db.collection('messages').deleteMany({ contactId });

      return successResponse({ id: contactId });
    }

    return errorResponse('Invalid request', 400);
  } catch (error) {
    console.error('Contacts error:', error);
    return errorResponse('Internal server error', 500);
  }
};
