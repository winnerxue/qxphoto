// server/index.js
// Express 应用的入口文件

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// 加载环境变量
dotenv.config({ path: './server/config/config.env' });

// 连接数据库
connectDB();

// 路由文件
const submission = require('./routes/submission');
const auth = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Helmet 安全中间件 - 自定义CSP策略以允许blob URL
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      "img-src": ["'self'", "data:", "blob:"]
    },
  },
}));

// Enable CORS
app.use(cors());

// 静态文件服务 - 提供上传的图片
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// 静态文件服务 - 提供前端构建的文件
app.use(express.static(path.join(__dirname, 'public/static')));

// 日志中间件
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// 挂载路由
// API 基础路径为 /api/v1
app.use('/api/v1/submissions', submission);
app.use('/api/v1/auth', auth);

// 对于所有非API请求，返回前端应用的index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/static/index.html'));
});

// 错误处理中间件（必须在所有路由之后）
app.use(errorHandler);

// 启动服务器
const server = app.listen(PORT, () => {
    console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// 全局未捕获的 Promise Rejection 处理
process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`);
    // 关闭服务器并退出进程
    server.close(() => {
        process.exit(1);
    });
});