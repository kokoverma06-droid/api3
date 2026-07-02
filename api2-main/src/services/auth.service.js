const prisma = require('../config/database');
const passwordUtil = require('../utils/password');
const jwtUtil = require('../utils/jwt');
const { ConflictError, AuthenticationError, NotFoundError } = require('../utils/errors');

const register = async (email, plainPassword, name) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  });

  if (existingUser) {
    throw new ConflictError('Email already registered');
  }

  const hashedPassword = await passwordUtil.hash(plainPassword);

  const user = await prisma.user.create({
    data: {
      email: email.toLowerCase(),
      password: hashedPassword,
      name,
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
    },
  });

  const token = jwtUtil.sign({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  return { user, token };
};

const login = async (email, plainPassword) => {
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  });

  if (!user) {
    throw new AuthenticationError('Invalid credentials');
  }

  if (user.deletedAt) {
    throw new AuthenticationError('Account has been deactivated');
  }

  const isPasswordValid = await passwordUtil.compare(plainPassword, user.password);

  if (!isPasswordValid) {
    throw new AuthenticationError('Invalid credentials');
  }

  const token = jwtUtil.sign({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
    },
    token,
  };
};

const getProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  return user;
};

const updateProfile = async (userId, data, currentPassword) => {
  if (data.email) {
    if (!currentPassword) {
      throw new AuthenticationError('Password is required when updating email');
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { password: true },
    });

    const isPasswordValid = await passwordUtil.compare(currentPassword, user.password);
    if (!isPasswordValid) {
      throw new AuthenticationError('Invalid password');
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        email: data.email.toLowerCase(),
        id: { not: userId },
      },
    });

    if (existingUser) {
      throw new ConflictError('Email already in use');
    }
    data.email = data.email.toLowerCase();
  }

  const updateData = { name: data.name };
  if (data.email) {
    updateData.email = data.email;
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: updateData,
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return updatedUser;
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
};
