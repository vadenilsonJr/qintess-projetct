const logger = require("../config/logger");

class AppError extends Error {
  constructor(message, status = 400, details = null) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

const errorHandler = (err, req, res, next) => {
  logger.error(`[${req.method}] ${req.originalUrl} - ${err.message}`);

  if (err instanceof AppError) {
    return res.status(err.status).json({
      error: err.message,
      ...(err.details && { details: err.details }),
    });
  }

  if (err.name === "SequelizeValidationError") {
    const details = err.errors.map(e => e.message);
    return res.status(400).json({ error: "Erro de validação", details });
  }

  if (err.name === "UnauthorizedError") {
    return res.status(401).json({ error: "Token inválido ou ausente" });
  }

  logger.error(err.stack);
  return res.status(500).json({
    error: "Erro interno do servidor",
    message: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
};

module.exports = { errorHandler, AppError };
