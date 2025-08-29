// server/utils/crypto.js
const crypto = require('crypto');

// 生成哈希值
const hashPassword = (password) => {
  // 使用 SHA-256 算法和盐值生成哈希
  const salt = process.env.CRYPTO_SALT || 'default_salt_qxphoto';
  return crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
};

// 验证密码
const verifyPassword = (password, hash) => {
  const hashedPassword = hashPassword(password);
  return hashedPassword === hash;
};

// 生成随机 session ID
const generateSessionId = () => {
  return crypto.randomBytes(32).toString('hex');
};

module.exports = {
  hashPassword,
  verifyPassword,
  generateSessionId
};