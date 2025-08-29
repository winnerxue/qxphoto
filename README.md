# 七夕表白墙应用 (Qixi Photo Wall)

一个基于 React 和 Express 的七夕表白墙应用，用户可以创建个性化的表白页面并分享给心仪的人。

## 功能特性

- 创建个性化的表白页面
- 支持上传图片作为配图
- 提供多种主题样式选择
- 自动生成浪漫表白语
- 生成唯一链接便于分享
- 支持微信分享功能
- 响应式设计，适配移动端和桌面端

## 技术栈

### 后端
- Node.js
- Express.js
- MongoDB (通过 Mongoose)
- Multer (图片上传)
- Jimp (图片处理)

### 前端
- React 18
- Material-UI (MUI)
- React Router v6
- Axios

## 项目结构

```
qxphoto/
├── client/          # React 前端应用
│   ├── public/
│   └── src/
│       ├── components/    # React 组件
│       ├── utils/         # 工具函数
│       └── ...
├── server/          # Express 后端服务
│   ├── config/      # 配置文件
│   ├── controllers/ # 控制器
│   ├── middleware/  # 中间件
│   ├── models/      # 数据模型
│   ├── public/      # 静态文件
│   ├── routes/      # 路由
│   └── ...
├── package.json     # 根目录 package.json (包含并发启动脚本)
└── README.md
```

## 快速开始

### 环境要求

- Node.js >= 14.x
- MongoDB (本地或云端实例)

### 安装依赖

```bash
# 在根目录安装所有依赖 (包括客户端和服务端)
npm install
```

### 环境变量配置

1. 复制 `server/config/example.config.env` 到 `server/config/config.env`
2. 根据需要修改配置文件中的环境变量

### 开发模式启动

```bash
# 启动开发服务器 (使用 nodemon 监听后端变化)
npm run dev
```

### 生产模式启动

```bash
# 构建前端应用并启动服务器
npm run build:deploy
npm start
```

### 启动后访问

默认情况下，应用将在 http://localhost:3000 上运行

## API 接口

### 表白相关

- `POST /api/v1/submissions` - 创建新的表白
- `GET /api/v1/submissions/:uniqueId` - 获取特定表白
- `GET /api/v1/submissions/phrases` - 获取随机表白语

### 管理员相关

- `POST /api/v1/auth/login` - 管理员登录
- `GET /api/v1/submissions` - 获取所有表白 (需要认证)

## 部署

### 构建前端应用

```bash
# 在 client 目录下执行
npm run build
```

### 部署步骤

1. 将前端构建文件复制到 `server/public/static/` 目录
2. 确保 MongoDB 数据库连接配置正确
3. 使用 `npm start` 启动生产服务器

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目。

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解更多详情。