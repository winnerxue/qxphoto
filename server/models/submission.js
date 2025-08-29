// server/models/submission.js
// 定义表白数据的 Mongoose Schema

const mongoose = require('mongoose');

// 表白数据的结构
const submissionSchema = new mongoose.Schema({
    // 表白对象的昵称
    toName: {
        type: String,
        required: true,
        trim: true
    },
    // 表白者的昵称
    fromName: {
        type: String,
        required: true,
        trim: true
    },
    // 表白内容
    message: {
        type: String,
        required: true
    },
    // 上传的图片路径 (相对于 public 目录)
    imagePath: {
        type: String,
        required: true
    },
    // 生成的唯一访问 ID
    uniqueId: {
        type: String,
        required: true,
        unique: true
    },
    // 创建时间
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// 创建并导出模型
const Submission = mongoose.model('Submission', submissionSchema);

module.exports = Submission;