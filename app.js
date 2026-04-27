const express = require('express');
const requestLogger = require('./middlewares/requestLogger');
const errorHandler = require('./middlewares/errorHandler');
const notificationRoutes = require('./routes/notificationRoutes');
const ApiResponse = require('./utils/response');
const { NotFoundError } = require('./utils/errors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(requestLogger);

app.get('/health', (req, res) => {
  res.status(200).json(ApiResponse.success({ status: 'ok' }, '服务运行正常'));
});

app.use('/api/notifications', notificationRoutes);

app.use((req, res, next) => {
  next(new NotFoundError('请求的资源不存在'));
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`API文档:
  - 健康检查: GET http://localhost:${PORT}/health
  - 通知相关: http://localhost:${PORT}/api/notifications`);
});

module.exports = app;