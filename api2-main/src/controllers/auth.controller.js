const authService = require('../services/auth.service');
const { success } = require('../utils/response');

const register = async (req, res) => {
  const { email, password, name } = req.body;
  const result = await authService.register(email, password, name);

  return success(res, result, 201);
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);

  return success(res, result);
};

const getProfile = async (req, res) => {
  const user = await authService.getProfile(req.user.id);

  return success(res, user);
};

const updateProfile = async (req, res) => {
  const { name, email, password } = req.body;
  const user = await authService.updateProfile(req.user.id, { name, email }, password);

  return success(res, user);
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
};
