import { Response } from 'express';
import { validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { PrismaClient, User } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';
import { validatePassword, hashPassword, comparePasswords } from '../utils/passwordUtils';
import { apiLimiter, authLimiter } from '../middleware/rateLimit';

// Extend the Express Request type to include rate limiting
declare global {
  namespace Express {
    interface Request {
      rateLimit?: {
        current: number;
        remaining: number;
        resetTime?: Date;
      };
    }
  }
}

const prisma = new PrismaClient();
const MAX_LOGIN_ATTEMPTS = 5;
const LOCK_TIME = 15 * 60 * 1000; // 15 minutes in milliseconds

export const register = async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, name, role } = req.body;

    // Validate password strength
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      return res.status(400).json({ error: passwordValidation.message });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role: role || 'ADMIN',
        loginAttempts: 0,
        lockUntil: null,
      },
    });

    const token = generateToken(user);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const login = async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Apply rate limiting
    await new Promise<void>((resolve, reject) => {
      authLimiter(req as any, res as any, (err) => {
        if (err) return reject(err);
        resolve();
      });
    }).catch(() => {
      throw new Error('Too many login attempts. Please try again later.');
    });

    const user = await prisma.user.findUnique({ where: { email } });

    // Check if account is locked
    const lockUntil = (user as any).lockUntil as Date | null;
    if (lockUntil && lockUntil > new Date()) {
      const remainingTime = Math.ceil((lockUntil.getTime() - Date.now()) / 1000 / 60);
      return res.status(403).json({
        error: `Account is temporarily locked. Try again in ${remainingTime} minutes.`,
      });
    }

    if (!user || !(await comparePasswords(password, user.password))) {
      // Increment login attempts
      if (user) {
        const loginAttempts = ((user as any).loginAttempts || 0) + 1;
        let lockUntil = null;

        if (loginAttempts >= MAX_LOGIN_ATTEMPTS) {
          lockUntil = new Date(Date.now() + LOCK_TIME);
        }

        await prisma.user.update({
          where: { id: user.id },
          data: {
            loginAttempts,
            lockUntil,
          },
        });

        if (lockUntil) {
          return res.status(403).json({
            error: `Account locked due to too many failed attempts. Try again in ${Math.ceil(LOCK_TIME / 1000 / 60)} minutes.`,
          });
        }
      }

      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Reset login attempts on successful login
    if ((user as any).loginAttempts > 0 || (user as any).lockUntil) {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          loginAttempts: 0,
          lockUntil: null,
        } as any, // Type assertion to handle custom fields
      });
    }

    const token = generateToken(user);

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Helper function to generate JWT token
const generateToken = (user: { id: string; email: string; role: string }) => {
  const secret = process.env.JWT_SECRET || 'your-secret-key';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    secret,
    { expiresIn }
  );
};
