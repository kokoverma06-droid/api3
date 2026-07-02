const success = (res, data, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    data,
  });
};

const error = (res, message, statusCode = 500, errorCode = 'INTERNAL_ERROR') => {
  return res.status(statusCode).json({
    success: false,
    error: {
      message,
      code: errorCode,
    },
  });
};

const paginated = (res, data, page, limit, total) => {
  return res.status(200).json({
    success: true,
    data,
    pagination: {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
};

module.exports = {
  success,
  error,
  paginated,
};
