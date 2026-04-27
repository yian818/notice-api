class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

class BadRequestError extends ApiError {
  constructor(message = '请求参数错误') {
    super(400, message);
  }
}

class NotFoundError extends ApiError {
  constructor(message = '资源不存在') {
    super(404, message);
  }
}

class UnauthorizedError extends ApiError {
  constructor(message = '未授权访问') {
    super(401, message);
  }
}

class ForbiddenError extends ApiError {
  constructor(message = '禁止访问') {
    super(403, message);
  }
}

class InternalServerError extends ApiError {
  constructor(message = '服务器内部错误') {
    super(500, message);
  }
}

module.exports = {
  ApiError,
  BadRequestError,
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
  InternalServerError
};