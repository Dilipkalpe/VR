import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { config } from '../config/database';

export const uploadFile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ message: 'No file uploaded' });
      return;
    }
    const url = `/uploads/${req.file.filename}`;
    res.json({ url, filename: req.file.filename, mimetype: req.file.mimetype });
  } catch (err) {
    next(err);
  }
};

export const uploadMultiple = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files?.length) {
      res.status(400).json({ message: 'No files uploaded' });
      return;
    }
    const urls = files.map((f) => ({ url: `/uploads/${f.filename}`, filename: f.filename }));
    res.json({ files: urls });
  } catch (err) {
    next(err);
  }
};
