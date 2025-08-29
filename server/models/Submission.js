// server/models/Submission.js
// 定义表白数据的 Mongoose Schema

const mongoose = require('mongoose');

// 表白数据的结构
const SubmissionSchema = new mongoose.Schema({
    // 表白对象的昵称
    toName: {
        type: String,
        required: [true, 'Please add a name for the person you are confessing to'],
        trim: true,
        maxlength: [50, 'Name cannot be more than 50 characters']
    },
    // 表白者的昵称
    fromName: {
        type: String,
        required: [true, 'Please add your name'],
        trim: true,
        maxlength: [50, 'Name cannot be more than 50 characters']
    },
    // 表白内容
    message: {
        type: String,
        required: [true, 'Please add a confession message'],
        maxlength: [500, 'Message cannot be more than 500 characters']
    },
    // 上传的图片路径 (相对于 public 目录)
    imagePath: {
        type: String,
        required: [true, 'Please upload an image']
    },
    // 生成的唯一访问 ID
    uniqueId: {
        type: String,
        required: [true, 'Unique ID is required'],
        unique: true,
        trim: true
    },
    // 主题选择
    theme: {
        type: String,
        required: [true, 'Please select a theme'],
        enum: ['qixi', 'dark', 'spring', 'ocean', 'purple'],
        default: 'qixi'
    },
    // 创建时间
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// 创建并导出模型
module.exports = mongoose.model('Submission', SubmissionSchema);