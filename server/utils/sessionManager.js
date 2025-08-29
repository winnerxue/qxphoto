// server/utils/sessionManager.js
// 会话管理器

// 简单的内存会话存储
// 在生产环境中，你应该使用 Redis 或其他持久化存储
const sessions = new Map();

// 创建会话
const createSession = (userId) => {
  const sessionId = require('./crypto').generateSessionId();
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24小时过期
  
  sessions.set(sessionId, {
    userId,
    expiresAt
  });
  
  return sessionId;
};

// 验证会话
const validateSession = (sessionId) => {
  if (!sessionId) {
    return false;
  }
  
  const session = sessions.get(sessionId);
  
  // 检查会话是否存在
  if (!session) {
    return false;
  }
  
  // 检查会话是否过期
  if (Date.now() > session.expiresAt) {
    // 删除过期会话
    sessions.delete(sessionId);
    return false;
  }
  
  return true;
};

// 删除会话
const deleteSession = (sessionId) => {
  sessions.delete(sessionId);
};

// 获取会话信息
const getSessionInfo = (sessionId) => {
  return sessions.get(sessionId);
};

module.exports = {
  createSession,
  validateSession,
  deleteSession,
  getSessionInfo
};