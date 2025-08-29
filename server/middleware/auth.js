// server/middleware/auth.js
// 鉴权中间件

const sessionManager = require('../utils/sessionManager');

// 鉴权中间件
const auth = (req, res, next) => {
  try {
    // 从请求头获取 session ID
    const sessionId = req.header('x-session-id');
    
    // 检查是否有 session ID
    if (!sessionId) {
      console.log('鉴权失败：缺少 x-session-id 头');
      return res.status(401).json({ 
        success: false, 
        error: '未授权访问，缺少会话 ID' 
      });
    }
    
    // 验证会话
    if (!sessionManager.validateSession(sessionId)) {
      console.log('鉴权失败：无效的会话 ID');
      return res.status(401).json({ 
        success: false, 
        error: '鉴权失败，无效的会话' 
      });
    }
    
    // 如果鉴权通过，继续执行下一个中间件
    console.log('鉴权成功');
    next();
  } catch (error) {
    console.error('鉴权中间件出错：', error);
    return res.status(500).json({ 
      success: false, 
      error: '服务器内部错误' 
    });
  }
};

module.exports = auth;