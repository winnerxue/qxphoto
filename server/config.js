// server/config.js
// 配置文件，存放数据库连接字符串、端口号等

// MongoDB 连接字符串
// 这里使用环境变量，如果没有则使用默认的本地地址
const MONGO_URI = process.env.MONGO_URI || 'mongodb://root:example@localhost:27017';

// 服务器监听端口
const PORT = process.env.PORT || 3010;

module.exports = {
    MONGO_URI,
    PORT
};