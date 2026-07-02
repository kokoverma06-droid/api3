const taskService = require('../services/task.service');
const { success, paginated } = require('../utils/response');

const create = async (req, res) => {
  const task = await taskService.create(req.user.id, req.body);

  return success(res, task, 201);
};

const list = async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const { status, priority } = req.query;

  const filters = {};
  if (status) filters.status = status;
  if (priority) filters.priority = priority;

  const { tasks, total } = await taskService.getByUser(req.user.id, filters, page, limit);

  return paginated(res, tasks, page, limit, total);
};

const getById = async (req, res) => {
  const task = await taskService.getById(req.params.id, req.user.id);

  return success(res, task);
};

const update = async (req, res) => {
  const task = await taskService.update(req.params.id, req.user.id, req.body);

  return success(res, task);
};

const remove = async (req, res) => {
  await taskService.remove(req.params.id, req.user.id);

  return res.status(204).send();
};

module.exports = {
  create,
  list,
  getById,
  update,
  remove,
};
