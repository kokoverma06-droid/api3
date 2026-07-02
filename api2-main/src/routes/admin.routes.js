const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const authMiddleware = require('../middleware/auth.middleware');
const authorize = require('../middleware/rbac.middleware');
const validate = require('../middleware/validation.middleware');
const { uuidParam, paginationQuery } = require('../validators/common.validator');
const asyncHandler = require('../middleware/async.middleware');
const { ROLES } = require('../utils/constants');

router.get(
  '/users',
  authMiddleware,
  authorize(ROLES.ADMIN),
  paginationQuery,
  validate,
  asyncHandler(adminController.listUsers)
);

router.get(
  '/users/:id',
  authMiddleware,
  authorize(ROLES.ADMIN),
  uuidParam('id'),
  validate,
  asyncHandler(adminController.getUser)
);

router.delete(
  '/users/:id',
  authMiddleware,
  authorize(ROLES.ADMIN),
  uuidParam('id'),
  validate,
  asyncHandler(adminController.deleteUser)
);

router.get(
  '/tasks',
  authMiddleware,
  authorize(ROLES.ADMIN),
  paginationQuery,
  validate,
  asyncHandler(adminController.listAllTasks)
);

module.exports = router;
