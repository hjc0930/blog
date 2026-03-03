import { registerAs } from '@nestjs/config';

export default registerAs('database', () => {
  const dbUrl = process.env.DATABASE_URL;

  // 解析 DATABASE_URL (格式: mysql://user:password@host:port/database)
  if (dbUrl) {
    const url = new URL(dbUrl);
    return {
      host: url.hostname,
      port: parseInt(url.port) || 3306,
      user: url.username,
      password: decodeURIComponent(url.password),
      database: url.pathname.slice(1), // 移除开头的 /
      url: dbUrl,
    };
  }

  // 如果没有 DATABASE_URL，使用单独的环境变量
  return {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'blog',
    url: null,
  };
});
