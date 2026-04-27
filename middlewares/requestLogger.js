const requestLogger = (req, res, next) => {
  const startTime = Date.now();
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl || req.url;
  const ip = req.ip || req.connection.remoteAddress || req.socket.remoteAddress;
  const userAgent = req.get('User-Agent');

  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);

  const originalJson = res.json;
  res.json = function(body) {
    const endTime = Date.now();
    const duration = endTime - startTime;
    const statusCode = res.statusCode;
    
    const logMessage = `[${timestamp}] ${method} ${url} - ${statusCode} - ${duration}ms`;
    
    if (statusCode >= 400) {
      console.error(logMessage);
    } else {
      console.log(logMessage);
    }
    
    return originalJson.call(this, body);
  };

  next();
};

module.exports = requestLogger;