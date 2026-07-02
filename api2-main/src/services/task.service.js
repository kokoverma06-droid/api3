const prisma = require('../config/database');
const { NotFoundError, AuthorizationError } = require('../utils/errors');

const create = async (userId, taskData) => {
  const task = await prisma.task.create({
    data: {
      ...taskData,
      userId,
    },
    select: {
      id: true,
      title: true,
      description: true,
      status: true,
      priority: true,
      dueDate: true,
      userId: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return task;
};

const getByUser = async (userId, filters = {}, page = 1, limit = 10) => {
  const where = {
    userId,
    deletedAt: null,
  };

  if (filters.status) {
    where.status = filters.status;
  }

  if (filters.priority) {
    where.priority = filters.priority;
  }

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

const getById = async (taskId, userId) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: {
      id: true,
      title: true,
      description: true,
      status: true,
      priority: true,
      dueDate: true,
      userId: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!task || task.deletedAt) {
    throw new NotFoundError('Task not found');
  }

  if (task.userId !== userId) {
    throw new AuthorizationError('You do not have access to this task');
  }

  return task;
};

const update = async (taskId, userId, data) => {
  await getById(taskId, userId);

  const task = await prisma.task.update({
    where: { id: taskId },
    data,
    select: {
      id: true,
      title: true,
      description: true,
      status: true,
      priority: true,
      dueDate: true,
      userId: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return task;
};

const remove = async (taskId, userId) => {
  await getById(taskId, userId);

  await prisma.task.update({
    where: { id: taskId },
    data: { deletedAt: new Date() },
  });
};

module.exports = {
  create,
  getByUser,
  getById,
  update,
  remove,
};
