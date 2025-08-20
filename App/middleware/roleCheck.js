// Check global admin or project role (owner/editor/viewer)
import Project from '../models/Project.js';

export const checkProjectRole = (allowedRoles) => {
  return async (req, res, next) => {
    if (req.user.globalRole === 'admin') return next();

    const projectId = req.params.projectId || req.body.projectId || req.params.id;
    if (!projectId) return res.status(400).json({ message: 'Project ID required' });

    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    const roleObj = project.roles.find(r => r.userId.toString() === req.user._id.toString());
    if (!roleObj || !allowedRoles.includes(roleObj.role)) {
      return res.status(403).json({ message: 'Access denied: insufficient permissions' });
    }

    req.project = project;
    next();
  };
};
