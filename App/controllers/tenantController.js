import Tenant from '../models/Tenant.js';

export const createTenant = async (req, res) => {
  try {
    const { name } = req.body;
    const existing = await Tenant.findOne({ name });
    if (existing) return res.status(400).json({ message: 'Tenant already exists' });

    const tenant = new Tenant({ name });
    await tenant.save();

    res.status(201).json(tenant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
