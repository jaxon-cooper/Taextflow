import { getDatabase } from '../lib/db';
import { successResponse, errorResponse, corsResponse, hashPassword } from '../lib/utils';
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

    // Get team members
    if (event.httpMethod === 'GET') {
      const members = await db.collection('users').find({ adminId: userId }).toArray();

      return successResponse(members.map(m => ({
        id: m._id.toString(),
        name: m.name,
        email: m.email,
        role: m.role,
        avatar: m.avatar,
        createdAt: m.createdAt,
        _id: undefined
      })));
    }

    const body = event.body ? JSON.parse(event.body) : {};

    // Create team member
    if (event.httpMethod === 'POST') {
      const { name, email } = body;

      if (!name || !email) {
        return errorResponse('Name and email are required', 400);
      }

      // Check if email already exists
      const existing = await db.collection('users').findOne({ email });
      if (existing) {
        return errorResponse('Email already in use', 400);
      }

      // Get admin's organization
      const admin = await db.collection('users').findOne({ _id: new ObjectId(userId) });
      if (!admin || admin.role !== 'ADMIN') {
        return errorResponse('Only admins can create team members', 403);
      }

      const newMember = {
        name,
        email,
        password: hashPassword('Member123!'),
        role: 'MEMBER',
        adminId: userId,
        organizationId: admin.organizationId,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
        createdAt: new Date()
      };

      const result = await db.collection('users').insertOne(newMember);

      return successResponse({
        id: result.insertedId.toString(),
        name: newMember.name,
        email: newMember.email,
        role: newMember.role,
        avatar: newMember.avatar,
        _id: undefined
      }, 201);
    }

    // Delete team member
    if (event.httpMethod === 'DELETE') {
      const memberId = event.path?.split('/').pop();

      const member = await db.collection('users').findOne({
        _id: new ObjectId(memberId),
        adminId: userId
      });

      if (!member) {
        return errorResponse('Team member not found', 404);
      }

      // Delete member
      await db.collection('users').deleteOne({ _id: new ObjectId(memberId) });

      // Unassign all numbers from this member
      await db.collection('numbers').updateMany(
        { assignedToMemberId: memberId },
        { $set: { assignedToMemberId: null } }
      );

      return successResponse({ id: memberId });
    }

    return errorResponse('Invalid request', 400);
  } catch (error) {
    console.error('Team error:', error);
    return errorResponse('Internal server error', 500);
  }
};
