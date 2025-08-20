import Project from '../models/Project.js';
import ActivityLog from '../models/ActivityLog.js';

export const createProject = async (req, res) => {
  const { tenantId, name, description, roles } = req.body;

  // roles: [{userId, role}], ensure at least one owner (usually creator)
  if (!roles || !roles.some(r => r.role === 'owner' && r.userId === req.user._id.toString())) {
    return res.status(400).json({ message: 'At least one owner role with creator userId required' });
  }

  const project = new Project({
    tenantId,
    name,
    description,
    createdBy: req.user._id,
    roles
  });

  await project.save();

  await ActivityLog.create({
    projectId: project._id,
    userId: req.user._id,
    action: 'Created project',
    details: { name }
  });

  res.status(201).json(project);
};

export const getProjects = async (req, res) => {
  // List projects where user has roles or global admin
  let projects;
  if (req.user.globalRole === 'admin') {
    projects = await Project.find();
  } else {
    projects = await Project.find({
      roles: { $elemMatch: { userId: req.user._id } }
    });
  }
  res.json(projects);
};

export const getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

export const updateProject = async (req, res) => {
  const { name, description, roles } = req.body;
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  // Only owners can update project
  const roleObj = project.roles.find(r => r.userId.toString() === req.user._id.toString());
  if (!roleObj || roleObj.role !== 'owner') {
    return res.status(403).json({ message: 'Only owners can update project' });
  }

  if (name) project.name = name;
  if (description) project.description = description;
  if (roles) project.roles = roles;

  await project.save();

  await ActivityLog.create({
    projectId: project._id,
    userId: req.user._id,
    action: 'Updated project',
    details: { name, description }
  });

  res.json(project);
};

export const deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  // Only owners or global admin can delete
  const roleObj = project.roles.find(r => r.userId.toString() === req.user._id.toString());
  if (req.user.globalRole !== 'admin' && (!roleObj || roleObj.role !== 'owner')) {
    return res.status(403).json({ message: 'Only owners or admins can delete project' });
  }

  await project.deleteOne();

  await ActivityLog.create({
    projectId: project._id,
    userId: req.user._id,
    action: 'Deleted project',
    details: {}
  });

  res.json({ message: 'Project deleted' });
};

export const getActivityLog = async (req, res) => {
  const logs = await ActivityLog.find({ projectId: req.params.id }).sort({ createdAt: -1 });
  res.json(logs);
};
