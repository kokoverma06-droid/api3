const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validation.middleware');
const taskValidator = require('../validators/task.validator');
const { uuidParam } = require('../validators/common.validator');
const asyncHandler = require('../middleware/async.middleware');

router.get(
  '/',
  authMiddleware,
  taskValidator.list,
  validate,
  asyncHandler(taskController.list)
);

router.post(
  '/',
  authMiddleware,
  taskValidator.create,
  validate,
  asyncHandler(taskController.create)
);

router.get(
  '/:id',
  authMiddleware,
  uuidParam('id'),
  validate,
  asyncHandler(taskController.getById)
);

router.put(
  '/:id',
  authMiddleware,
  uuidParam('id'),
  taskValidator.update,
  validate,
  asyncHandler(taskController.update)
);

router.delete(
  '/:id',
  authMiddleware,
  uuidParam('id'),
  validate,
  asyncHandler(taskController.remove)
);

module.exports = router;
