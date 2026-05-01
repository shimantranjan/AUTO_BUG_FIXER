import express from 'express';
import multer from 'multer';
import path from 'path';
import { analyzeCode } from '../controllers/codeController.js';
import { ensureUploadsDir } from '../utils/fileUtil.js';

const router = express.Router();

ensureUploadsDir();

// Multer storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

// File validation filter (.js, .py, .java only)
const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (['.js', '.py', '.java'].includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only .js, .py, and .java are allowed.'), false);
    }
};

// Protect upload with limit (1MB max size)
const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 1 * 1024 * 1024 }
});

// Middleware gracefully managing Multer validation constraints
const uploadMiddleware = (req, res, next) => {
    const uploader = upload.single('file');
    uploader(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            return res.status(400).json({ success: false, message: `Upload error: ${err.message}` });
        } else if (err) {
            return res.status(400).json({ success: false, message: err.message });
        }
        next();
    });
};

// Route: POST /api/analyze
router.post('/analyze', uploadMiddleware, analyzeCode);

export default router;
