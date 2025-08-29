// server/routes/auth.js
// 鉴权相关路由

const express = require('express');
const { login, logout } = require('../controllers/authController');

const router = express.Router();

// 登录路由
router.route('/login').post(login);

// 登出路由
router.route('/logout').post(logout);

module.exports = router;