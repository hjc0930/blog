import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'blog-secret-key-for-jwt-token-generation-2024',
  expiresIn: process.env.JWT_EXPIRATION || '30min',
}));
