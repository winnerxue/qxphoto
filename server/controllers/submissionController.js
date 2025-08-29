// server/controllers/submissionController.js
// 处理表白相关业务逻辑

const Submission = require('../models/Submission');
const asyncHandler = require('../utils/asyncHandler');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const Jimp = require('jimp');

// 配置 multer 用于处理文件上传
// 文件将被存储在 server/public/uploads 目录下
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = path.join(__dirname, '../public/uploads');
        // 确保上传目录存在
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        // 生成一个唯一的文件名
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    // 只接受图片文件
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'), false);
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 限制文件大小为 5MB
    },
    fileFilter: fileFilter
});

// 随机生成表白语的示例数据
const romanticPhrases = [
    "山无陵，江水为竭，冬雷震震，夏雨雪，天地合，乃敢与君绝。",
    "愿得一心人，白头不相离。",
    "执子之手，与子偕老。",
    "在天愿作比翼鸟，在地愿为连理枝。",
    "两情若是久长时，又岂在朝朝暮暮。",
    "金风玉露一相逢，便胜却人间无数。",
    "此情可待成追忆，只是当时已惘然。",
    "衣带渐宽终不悔，为伊消得人憔悴。",
    "天涯地角有穷时，只有相思无尽处。",
    "红豆生南国，春来发几枝。愿君多采撷，此物最相思。"
];

// @desc    Get random romantic phrase
// @route   GET /api/v1/submissions/phrases
// @access  Public
exports.getPhrase = asyncHandler(async (req, res, next) => {
    // 随机选择一条表白语
    const randomIndex = Math.floor(Math.random() * romanticPhrases.length);
    res.status(200).json({
        success: true,
        data: { phrase: romanticPhrases[randomIndex] }
    });
});

// @desc    Create a new submission
// @route   POST /api/v1/submissions
// @access  Public
exports.createSubmission = asyncHandler(async (req, res, next) => {
    // 检查必需的表单字段
    const { toName, fromName, message, theme } = req.body;
    if (!toName || !fromName || !message) {
        // 如果字段缺失，删除已上传的文件（如果存在）
        if (req.file && req.file.path) {
            fs.unlinkSync(req.file.path);
        }
        return res.status(400).json({ success: false, error: '请填写所有必填字段。' });
    }

    try {
        let imagePathRelativeToPublic = null;
        
        // 如果上传了文件，则处理图片
        if (req.file) {
            // 使用 Jimp 处理图片（例如压缩）
            const image = await Jimp.read(req.file.path);
            // 调整图片大小，例如最大宽度为 800 像素，保持宽高比
            image.scaleToFit(800, Jimp.AUTO);
            // 保存处理后的图片，覆盖原文件
            await image.writeAsync(req.file.path);

            // 计算图片相对于 public 目录的路径，以便在前端引用
            // req.file.path 是完整路径，例如 '/root/qxphoto/server/public/uploads/image-123456.jpg'
            // 我们需要的是 '/uploads/image-123456.jpg'
            imagePathRelativeToPublic = '/uploads/' + path.basename(req.file.path);
        }

        // 生成一个唯一的 ID 用于访问链接
        const uniqueId = require('crypto').randomBytes(8).toString('hex');

        // 创建新的表白数据对象
        const submission = await Submission.create({
            toName,
            fromName,
            message,
            imagePath: imagePathRelativeToPublic, // 存储相对路径，可能为 null
            uniqueId,
            theme: theme || 'qixi' // 默认使用七夕主题
        });

        // 构建可访问的静态网页链接
        // 假设前端会根据 uniqueId 构建页面
        const displayUrl = `/display/${uniqueId}`;

        // 返回成功响应，包含生成的数据
        res.status(201).json({
            success: true,
            data: {
                submission,
                displayUrl: displayUrl
            }
        });
    } catch (error) {
        console.error('提交表白时出错:', error);
        // 发生错误时删除已上传的文件（如果存在）
        if (req.file && req.file.path) {
            fs.unlinkSync(req.file.path);
        }
        return next(error); // 交给全局错误处理器
    }
});

// @desc    Get all submissions
// @route   GET /api/v1/submissions
// @access  Private (需要鉴权)
exports.getSubmissions = asyncHandler(async (req, res, next) => {
    try {
        console.log('获取所有表白信息');
        const submissions = await Submission.find().sort({ createdAt: -1 }); // 按创建时间倒序
        
        console.log(`找到 ${submissions.length} 条表白信息`);
        res.status(200).json({
            success: true,
            count: submissions.length,
            data: submissions
        });
    } catch (error) {
        console.error('获取表白列表时出错:', error);
        return next(error); // 交给全局错误处理器
    }
});

// @desc    Get single submission by uniqueId
// @route   GET /api/v1/submissions/:uniqueId
// @access  Public
exports.getSubmission = asyncHandler(async (req, res, next) => {
    try {
        const submission = await Submission.findOne({ uniqueId: req.params.uniqueId });

        if (!submission) {
            return res.status(404).json({
                success: false,
                error: 'Submission not found'
            });
        }

        res.status(200).json({
            success: true,
            data: submission
        });
    } catch (error) {
        console.error('获取单个表白信息时出错:', error);
        return next(error); // 交给全局错误处理器
    }
});

// 导出 multer 中间件，供路由使用
exports.uploadImage = upload.single('image');