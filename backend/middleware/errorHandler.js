const errorHandler = (err, req, res, next) => {
  console.error("ERROR:", err);

  // Default error
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error ❌";

  // 🔥 MySQL errors
  if (err.code === 'ER_DUP_ENTRY') {
    statusCode = 400;
    message = "Duplicate entry (email already exists) ❌";
  }

  if (err.code === 'ER_BAD_NULL_ERROR') {
    statusCode = 400;
    message = "Missing required fields ❌";
  }

  // 🔐 JWT errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = "Invalid Token ❌";
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = "Token Expired ❌";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;