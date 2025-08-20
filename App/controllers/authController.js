import User from '../models/User.js';
import { generateToken } from '../../utils/generateToken.js';

export const register = async (req, res) => {
  const { email, password, globalRole } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: 'User already exists' });

  const user = await User.create({ email, password, globalRole });
  const token = generateToken(user._id, user.globalRole);

  res.status(201).json({
    _id: user._id,
    email: user.email,
    globalRole: user.globalRole,
    token
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      email: user.email,
      globalRole: user.globalRole,
      token: generateToken(user._id, user.globalRole)
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};
