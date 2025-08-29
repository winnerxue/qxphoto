// server/controllers/authController.js
// 鉴权控制器

const { hashPassword, verifyPassword } = require('../utils/crypto');
const { createSession } = require('../utils/sessionManager');

// @desc    管理员登录
// @route   POST /api/v1/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { password } = req.body;
    
    // 检查是否提供了密码
    if (!password) {
      return res.status(400).json({
        success: false,
        error: '请提供密码'
      });
    }
    
    // 获取环境变量中的加密密码
    const cryptoPassword = process.env.CRYPTO_PASSWORD;
    
    // 验证密码
    if (!verifyPassword(password, hashPassword(cryptoPassword))) {
      return res.status(401).json({
        success: false,
        error: '密码错误'
      });
    }
    
    // 创建会话
    const sessionId = createSession('admin');
    
    // 返回会话 ID
    res.status(200).json({
      success: true,
      data: {
        sessionId,
        message: '登录成功'
      }
    });
  } catch (error) {
    console.error('登录时出错:', error);
    return res.status(500).json({
      success: false,
      error: '服务器内部错误'
    });
  }
};

// @desc    管理员登出
// @route   POST /api/v1/auth/logout
// @access  Private
exports.logout = async (req, res, next) => {
  try {
    // 从请求头获取 session ID
    const sessionId = req.header('x-session-id');
    
    // 删除会话
    require('../utils/sessionManager').deleteSession(sessionId);
    
    res.status(200).json({
      success: true,
      data: {
        message: '登出成功'
      }
    });
  } catch (error) {
    console.error('登出时出错:', error);
    return res.status(500).json({
      success: false,
      error: '服务器内部错误'
    });
  }
};