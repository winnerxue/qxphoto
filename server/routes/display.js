// server/routes/display.js
// 处理表白页面展示的路由

const express = require('express');
const router = express.Router();
const Submission = require('../models/submission');

// GET /display/:uniqueId - 根据唯一 ID 展示表白页面
router.get('/:uniqueId', async (req, res) => {
    try {
        // 从 URL 参数中获取 uniqueId
        const { uniqueId } = req.params;

        // 在数据库中查找对应的表白数据
        const submission = await Submission.findOne({ uniqueId: uniqueId });

        // 如果没有找到，返回 404
        if (!submission) {
            return res.status(404).render('404', { title: '表白未找到' });
        }

        // 如果找到了，渲染 display.ejs 模板，并传入数据
        // submission 对象将被传递给模板
        res.render('display', { submission: submission, title: `给 ${submission.toName} 的表白` });

    } catch (error) {
        console.error('获取表白页面时出错:', error);
        // 发生错误时，返回 500 并渲染错误页面 (如果有的话)
        res.status(500).render('500', { title: '服务器错误' });
    }
});

module.exports = router;