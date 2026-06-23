import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { config } from '../config/database';
import { User, IUser } from '../models/User';
import { AppError } from '../middleware/errorHandler';

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, 12);
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const generateToken = (user: IUser): string => {
  return jwt.sign(
    { id: user._id.toString(), email: user.email, role: user.role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn } as jwt.SignOptions
  );
};

export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'user';
}): Promise<{ user: IUser; token: string }> => {
  const existing = await User.findOne({ email: data.email });
  if (existing) throw new AppError('Email already registered', 400);

  const user = await User.create({
    ...data,
    password: await hashPassword(data.password),
    role: data.role || 'user',
  });

  return { user, token: generateToken(user) };
};

export const loginUser = async (email: string, password: string): Promise<{ user: IUser; token: string }> => {
  const user = await User.findOne({ email });
  if (!user) throw new AppError('Invalid credentials', 401);

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new AppError('Invalid credentials', 401);

  return { user, token: generateToken(user) };
};

export const sanitizeUser = (user: IUser) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  favorites: user.favorites,
});
