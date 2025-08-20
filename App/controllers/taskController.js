import Task from '../models/Task.js';
import ActivityLog from '../models/ActivityLog.js';

export const createTask = async (req, res) => {
  const { projectId, title, description, assignedTo } = req.body;

  const task = new Task({
    projectId,
    title,
    description,
    assignedTo
  });
  await task.save();

  await ActivityLog.create({
    projectId,
    userId: req.user._id,
    action: 'Created task',
    details: { title }
  });

  res.status(201).json(task);
};

export const getTasksByProject = async (req, res) => {
  const tasks = await Task.find({ projectId: req.params.projectId });
  res.json(tasks);
};

export const updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });

  task.status = status;
  await task.save();

  await ActivityLog.create({
    projectId: task.projectId,
    userId: req.user._id,
    action: 'Updated task status',
    details: { taskId: task._id, status }
  });

  res.json(task);
};

export const addComment = async (req, res) => {
  const { message } = req.body;
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });

  task.comments.push({ userId: req.user._id, message });
  await task.save();

  await ActivityLog.create({
    projectId: task.projectId,
    userId: req.user._id,
    action: 'Added comment',
    details: { taskId: task._id, message }
  });

  res.json(task);
};
