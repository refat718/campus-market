module.exports = {
  port: 3000,
  db: {
    host: 'localhost',
    user: 'root',
    password: 'your_password',
    database: 'campus_market',
    port: 3306,
  },
  jwt: {
    secret: 'campus_market_jwt_secret_key_2026',
    expiresIn: '7d',
  },
  wechat: {
    appId: 'your_appid',
    appSecret: 'your_app_secret',
  },
  upload: {
    maxSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
  },
};
