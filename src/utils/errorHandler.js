export function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
export class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

export function errorMiddleware(err, req, res, next) {
  console.error("🔥 Error:", err);

  // erro conhecido da aplicação
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message
    });
  }

  // erro inesperado
  res.status(500).json({
    success: false,
    error: "Erro interno do servidor"
  });
}