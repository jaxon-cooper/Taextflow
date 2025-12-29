import { Handler, HandlerContext } from '@netlify/functions';
import { getDatabase } from '../lib/db';
import { successResponse, errorResponse, corsResponse, generateId, hashPassword, verifyPassword, getAuthToken } from '../lib/utils';

interface LoginRequest {
  email: string;
}

interface SignupRequest {
  name: string;
  email: string;
  password?: string;
}

export const handler: Handler = async (event: any, context: HandlerContext) => {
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

      const newUser = {
        name: body.name,
        email: body.email,
        password: hashPassword(body.password || 'Member123!'),
        role: 'ADMIN',
        walletBalance: 15.00,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(body.name)}&background=14b8a6&color=fff`,
        createdAt: new Date(),
        lastLogin: new Date()
      };

      const result = await db.collection('users').insertOne(newUser);
      const token = getAuthToken(result.insertedId.toString());

      return successResponse({
        id: result.insertedId.toString(),
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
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
