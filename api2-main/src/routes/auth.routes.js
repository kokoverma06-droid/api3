const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validation.middleware');
const authValidator = require('../validators/auth.validator');
const asyncHandler = require('../middleware/async.middleware');

router.post(
  '/register',
  authValidator.register,
  validate,
  asyncHandler(authController.register)
);

router.post(
  '/login',
  authValidator.login,
  validate,
  asyncHandler(authController.login)
);

router.get(
  '/profile',
  authMiddleware,
  asyncHandler(authController.getProfile)
);

router.put(
  '/profile',
  authMiddleware,
  authValidator.updateProfile,
  validate,
  asyncHandler(authController.updateProfile)
);

module.exports = router;
