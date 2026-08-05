import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import UserModel from '../models/user.model.js';

const userModel = new UserModel();
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';

if (!JWT_SECRET) {
  throw new Error('Missing JWT_SECRET environment variable');
}

const serializeUser = (user) => ({
  id: user.id,
  email: user.email,
  full_name: user.full_name,
  avatar_url: user.avatar_url,
  role: user.role,
  status: user.status,
  created_at: user.created_at,
  updated_at: user.updated_at,
});

export const register = async (req, res) => {
  try {
    const { email, password, full_name, role, status, avatar_url } = req.body;

    if (!email || !password || !full_name || !role || !status) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const createdUser = await userModel.create({
      email,
      password_hash,
      full_name,
      avatar_url,
      role,
      status,
    });

    res.status(201).json({ user: serializeUser(createdUser) });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await userModel.getByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password_hash || '');
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role, email: user.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.status(200).json({ token, user: serializeUser(user) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
