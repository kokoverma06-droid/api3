const { validationResult } = require('express-validator');
const { ValidationError } = require('../utils/errors');

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const errorList = errors.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg,
    }));
    const message = errorList.map((e) => `${e.field}: ${e.message}`).join('; ');
    const error = new ValidationError(message);
    error.fields = errorList;
    return next(error);
  }

  next();
};

module.exports = validate;
