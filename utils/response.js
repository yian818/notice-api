class ApiResponse {
  constructor(code, message, data = null) {
    this.code = code;
    this.message = message;
    this.data = data;
    this.timestamp = new Date().toISOString();
  }

  static success(data, message = '操作成功') {
    return new ApiResponse(200, message, data);
  }

  static created(data, message = '创建成功') {
    return new ApiResponse(201, message, data);
  }

  static error(code, message) {
    return new ApiResponse(code, message, null);
  }

  static badRequest(message = '请求参数错误') {
    return new ApiResponse(400, message, null);
  }

  static notFound(message = '资源不存在') {
    return new ApiResponse(404, message, null);
  }

  static internalError(message = '服务器内部错误') {
    return new ApiResponse(500, message, null);
  }

  static paginated(data, page, pageSize, total) {
    return new ApiResponse(200, '获取成功', {
      list: data,
      pagination: {
        page: page,
        pageSize: pageSize,
        total: total,
        totalPages: Math.ceil(total / pageSize)
      }
    });
  }
}

module.exports = ApiResponse;