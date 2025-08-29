// server/routes/submission.js
// 表白相关的 API 路由

const express = require('express');
const {
    getPhrase,
    createSubmission,
    getSubmissions,
    getSubmission,
    uploadImage
} = require('../controllers/submissionController');

// 引入鉴权中间件
const auth = require('../middleware/auth');

const router = express.Router();

// 定义路由
// 获取随机表白语
router.route('/phrases').get(getPhrase);

// 创建表白 (需要先上传图片中间件)
router.route('/').post(uploadImage, createSubmission);

// 获取所有表白 (用于管理页面，需要鉴权)
router.route('/').get(auth, getSubmissions);

// 根据 uniqueId 获取单个表白
router.route('/:uniqueId').get(getSubmission);

module.exports = router;