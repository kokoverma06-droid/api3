const userService = require('../services/user.service');
const { success, paginated } = require('../utils/response');

const listUsers = async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;

  const { users, total } = await userService.getAll(page, limit);

  return paginated(res, users, page, limit, total);
};

const getUser = async (req, res) => {
  const user = await userService.getById(req.params.id);

  return success(res, user);
};

const deleteUser = async (req, res) => {
  await userService.softDelete(req.params.id);

  return res.status(204).send();
};

const listAllTasks = async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;

  const { tasks, total } = await userService.getAllTasks(page, limit);

  return paginated(res, tasks, page, limit, total);
};

module.exports = {
  listUsers,
  getUser,
  deleteUser,
  listAllTasks,
};
