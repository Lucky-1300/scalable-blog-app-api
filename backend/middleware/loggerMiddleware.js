const loggerMiddleware = (req, res, next) => {
  console.log(
    `📍 ${new Date().toISOString()} - ${req.method} ${req.path} - IP: ${req.ip}`
  );

  // Log request body (avoid logging sensitive data like passwords)
  if (req.method !== "GET") {
    const bodyForLog = { ...req.body };
    if (bodyForLog.password) delete bodyForLog.password;
    console.log(`📦 Body:`, bodyForLog);
  }

  // Log response time
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `✅ Response: ${res.statusCode} - ${duration}ms\n`
    );
  });

  next();
};

module.exports = loggerMiddleware;
