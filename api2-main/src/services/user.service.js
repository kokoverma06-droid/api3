const prisma = require('../config/database');
const { NotFoundError } = require('../utils/errors');

const getAll = async (page = 1, limit = 10) => {
  const where = {
    deletedAt: null,
  };

  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.user.count({ where }),
  ]);

  return { users, total };
};

const getById = async (userId) => {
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

  if (!user || user.deletedAt) {
    throw new NotFoundError('User not found');
  }

  return user;
};

const softDelete = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, deletedAt: true },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  if (user.deletedAt) {
    throw new NotFoundError('User already deleted');
  }

  const deletedAt = new Date();

  await prisma.$transaction([
    prisma.task.updateMany({
      where: { userId },
      data: { deletedAt },
    }),
    prisma.user.update({
      where: { id: userId },
      data: { deletedAt },
    }),
  ]);
};

const getAllTasks = async (page = 1, limit = 10) => {
  const where = {
    deletedAt: null,
  };

  const skip = (page - 1) * limit;

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        dueDate: true,
        userId: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        createdAt: true,
        updatedAt: true,
      },
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.task.count({ where }),
  ]);

  return { tasks, total };
};

module.exports = {
  getAll,
  getById,
  softDelete,
  getAllTasks,
};
