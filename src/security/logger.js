const crypto = require("crypto");
const pino = require("pino");

const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  redact: {
    paths: [
      "req.headers.authorization",
      "password",
      "accessToken",
      "refreshToken",
      "documento",
      "telefone",
      "email",
    ],
    censor: "[REDACTED]",
  },
});

function requestLogger(req, res, next) {
  const correlationId = req.headers["x-correlation-id"] || crypto.randomUUID();
  req.correlationId = correlationId;
  res.setHeader("X-Correlation-Id", correlationId);

  const startedAt = Date.now();

  res.on("finish", () => {
    logger.info({
      correlationId,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Date.now() - startedAt,
      userId: req.user?.sub,
      role: req.user?.role,
      ip: req.ip,
    });
  });

  next();
}

function audit(event, req, details = {}) {
  logger.info({
    event,
    audit: true,
    correlationId: req.correlationId,
    userId: req.user?.sub,
    role: req.user?.role,
    ip: req.ip,
    details,
  });
}

module.exports = {
  logger,
  requestLogger,
  audit,
};

