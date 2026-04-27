const ApiResponse = require('../utils/response');
const { ApiError } = require('../utils/errors');

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);
  console.error('Stack:', err.stack);

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json(
      ApiResponse.error(err.statusCode, err.message)
    );
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json(
      ApiResponse.badRequest(err.message)
    );
  }

  if (err.name === 'CastError') {
    return res.status(400).json(
      ApiResponse.badRequest('无效的参数格式')
    );
  }

  if (err.name === 'SyntaxError' && err.message.includes('JSON')) {
    return res.status(400).json(
      ApiResponse.badRequest('请求体JSON格式错误')
    );
  }

  return res.status(500).json(
    ApiResponse.internalError('服务器内部错误')
  );
};

module.exports = errorHandler;