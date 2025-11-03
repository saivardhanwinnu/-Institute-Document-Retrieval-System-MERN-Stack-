import jwt from 'jsonwebtoken';

export function signToken(userId) {
  const secret = process.env.JWT_SECRET;
  const payload = { userId };
  return jwt.sign(payload, secret, { expiresIn: '7d' });
}


