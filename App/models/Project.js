import mongoose from 'mongoose';

const roleEnum = ['owner', 'editor', 'viewer'];

const projectSchema = new mongoose.Schema({
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant', required: true },
  name: { type: String, required: true },
  description: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  roles: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    role: { type: String, enum: roleEnum, default: 'viewer' }
  }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Project', projectSchema);
