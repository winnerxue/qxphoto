// server/utils/asyncHandler.js
// 用于包装异步路由处理器的高阶函数，避免重复的 try/catch

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;