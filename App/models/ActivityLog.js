import mongoose from 'mongoose';

const activityLogSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: { type: String, required: true },
  details: Object,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('ActivityLog', activityLogSchema);
