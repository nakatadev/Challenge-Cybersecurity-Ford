const { logger } = require("./logger");

function notFoundHandler(req, _res, next) {
  const error = new Error("Recurso nao encontrado.");
  error.statusCode = 404;
  error.code = "NOT_FOUND";
  next(error);
}

function errorHandler(error, req, res, _next) {
  const statusCode = error.statusCode || 500;
  const code = error.code || "INTERNAL_ERROR";

  logger.error({
    correlationId: req.correlationId,
    code,
    statusCode,
    message: error.message,
  });

  res.status(statusCode).json({
    error: code,
    message: statusCode >= 500 ? "Erro interno. Tente novamente mais tarde." : error.message,
    correlationId: req.correlationId,
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};

