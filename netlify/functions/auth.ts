import { getDatabase } from '../lib/db';
import { successResponse, errorResponse, corsResponse, generateId, hashPassword, verifyPassword, getAuthToken } from '../lib/utils';

export default async (event: any, context: any) => {
  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return corsResponse();
  }

  try {
    const db = await getDatabase();
    const { action, email, name, password } = event.queryStringParameters || {};
    const body = event.body ? JSON.parse(event.body) : {};

    // Login
    if (event.httpMethod === 'POST' && body.action === 'login') {
      const user = await db.collection('users').findOne({ email: body.email });

      if (!user) {
        return errorResponse('User not found', 404);
      }

      const token = getAuthToken(user._id.toString());
      return successResponse({
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId,
        adminId: user.adminId,
        avatar: user.avatar,
        walletBalance: user.walletBalance || 0,
        token
      });
    }

    // Signup
    if (event.httpMethod === 'POST' && body.action === 'signup') {
      // Check if user exists
      const existingUser = await db.collection('users').findOne({ email: body.email });
      if (existingUser) {
        return errorResponse('Email already registered', 400);
      }

      // Create organization for admin
      const organizationResult = await db.collection('organizations').insertOne({
        adminId: new (require('mongodb')).ObjectId().toString(),
        name: `${body.name}'s Organization`,
        createdAt: new Date(),
        twilioConnectedAt: null
      });

      const newUser = {
        name: body.name,
        email: body.email,
        password: hashPassword(body.password || 'Member123!'),
        role: 'ADMIN',
        organizationId: organizationResult.insertedId.toString(),
        walletBalance: 15.00,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(body.name)}&background=14b8a6&color=fff`,
        createdAt: new Date(),
        lastLogin: new Date()
      };

      const result = await db.collection('users').insertOne(newUser);

      // Update organization with admin ID
      await db.collection('organizations').updateOne(
        { _id: organizationResult.insertedId },
        { $set: { adminId: result.insertedId.toString() } }
      );

      const token = getAuthToken(result.insertedId.toString());

      return successResponse({
        id: result.insertedId.toString(),
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        organizationId: newUser.organizationId,
        avatar: newUser.avatar,
        walletBalance: newUser.walletBalance,
        token
      }, 201);
    }

    // Verify Token
    if (event.httpMethod === 'GET' && event.path?.includes('verify')) {
      const authHeader = event.headers?.authorization;
      if (!authHeader) {
        return errorResponse('No authorization header', 401);
      }

      const token = authHeader.replace('Bearer ', '');
      const [userId] = Buffer.from(token, 'base64').toString().split(':');

      const user = await db.collection('users').findOne({ _id: userId });
      if (!user) {
        return errorResponse('Invalid token', 401);
      }

      return successResponse({
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId,
        adminId: user.adminId,
        avatar: user.avatar,
        walletBalance: user.walletBalance || 0
      });
    }

    return errorResponse('Invalid request', 400);
  } catch (error) {
    console.error('Auth error:', error);
    return errorResponse('Internal server error', 500);
  }
};
