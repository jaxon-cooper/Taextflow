export function successResponse<T>(data: T, statusCode = 200) {
  return {
    statusCode,
    body: JSON.stringify({
      success: true,
      data
    }),
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
    }
  };
}

export function errorResponse(error: string, statusCode = 400) {
  return {
    statusCode,
    body: JSON.stringify({
      success: false,
      error
    }),
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
    }
  };
}

export function corsResponse() {
  return {
    statusCode: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
    }
  };
}

export function generateId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function hashPassword(password: string): string {
  // In production, use bcrypt. For now, use simple hash
  // This is just for demo - NEVER use in production
  return Buffer.from(password).toString('base64');
}

export function verifyPassword(plainPassword: string, hashedPassword: string): boolean {
  return hashPassword(plainPassword) === hashedPassword;
}

export function getAuthToken(userId: string): string {
  // In production, use JWT
  return Buffer.from(`${userId}:${Date.now()}`).toString('base64');
}
