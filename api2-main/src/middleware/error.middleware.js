const config = require('../config');
const { HTTP_STATUS, ERROR_CODES } = require('../utils/constants');
const { AppError } = require('../utils/errors');

const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  err.errorCode = err.errorCode || ERROR_CODES.INTERNAL_ERROR;

  if (config.env === 'development') {
    console.error('Error:', err);
  }

  if (err.name === 'PrismaClientKnownRequestError') {
    if (err.code === 'P2002') {
      const field = err.meta?.target?.[0] || 'field';
      return res.status(HTTP_STATUS.CONFLICT).json({
        success: false,
        error: {
          message: `${field} already exists`,
          code: ERROR_CODES.CONFLICT_ERROR,
        },
      });
    }
    if (err.code === 'P2025') {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        success: false,
        error: {
          message: 'Resource not found',
          code: ERROR_CODES.NOT_FOUND_ERROR,
        },
      });
    }
  }

  if (err.name === 'PrismaClientValidationError') {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      error: {
        message: 'Invalid data provided',
        code: ERROR_CODES.VALIDATION_ERROR,
      },
    });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(HTTP_STATUS.UNAUTHORIZED).json({
      success: false,
      error: {
        message: 'Invalid token',
        code: ERROR_CODES.AUTHENTICATION_ERROR,
      },
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(HTTP_STATUS.UNAUTHORIZED).json({
      success: false,
      error: {
        message: 'Token expired',
        code: ERROR_CODES.AUTHENTICATION_ERROR,
      },
    });
  }

  if (err instanceof AppError) {
    const errorResponse = {
      message: err.message,
      code: err.errorCode,
    };
    if (err.fields) {
      errorResponse.fields = err.fields;
    }
    return res.status(err.statusCode).json({
      success: false,
      error: errorResponse,
    });
  }

  res.status(err.statusCode).json({
    success: false,
    error: {
      message: config.env === 'development' ? err.message : 'Internal server error',
      code: err.errorCode,
    },
  });
};

module.exports = errorHandler;
