const bcrypt = require('bcrypt');
const config = require('../config');

const hash = async (password) => {
  return bcrypt.hash(password, config.bcrypt.saltRounds);
};

const compare = async (password, hashedPassword) => {
  return bcrypt.compare(password, hashedPassword);
};

module.exports = {
  hash,
  compare,
};
