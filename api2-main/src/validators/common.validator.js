const { param, query } = require('express-validator');

const uuidParam = (fieldName) => {
  return param(fieldName)
    .notEmpty()
    .withMessage(`${fieldName} is required`)
    .isUUID(4)
    .withMessage(`Invalid ${fieldName} format`);
};

const paginationQuery = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer')
    .toInt(),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100')
    .toInt(),
];

module.exports = {
  uuidParam,
  paginationQuery,
};
