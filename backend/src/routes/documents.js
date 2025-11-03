import express from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { Document } from '../models/Document.js';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.resolve(__dirname, '../../', process.env.UPLOAD_DIR || 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const safeName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.\-]/g, '_')}`;
    cb(null, safeName);
  }
});
const upload = multer({ storage });

// List documents (students see public/students; admin sees all)
router.get('/', requireAuth, async (req, res) => {
  const isAdmin = req.user.role === 'admin';
  const where = isAdmin ? {} : { visibility: { $in: ['public', 'students'] } };
  const docs = await Document.find(where).sort({ createdAt: -1 }).lean();
  res.json(docs);
});

// Upload document (admin only)
router.post('/', requireAuth, requireRole('admin'), upload.single('file'), async (req, res) => {
  try {
    const { title, description, visibility } = req.body;
    if (!req.file || !title) return res.status(400).json({ message: 'Missing file or title' });
    const doc = await Document.create({
      title,
      description,
      visibility: visibility || 'students',
      filePath: req.file.path,
      mimeType: req.file.mimetype,
      uploadedBy: req.user.id
    });

    req.app.get('io').emit('documents:changed', { type: 'created', id: doc._id.toString() });
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Download document
router.get('/:id/download', requireAuth, async (req, res) => {
  const doc = await Document.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  const isAdmin = req.user.role === 'admin';
  if (!isAdmin && !['public', 'students'].includes(doc.visibility)) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  res.setHeader('Content-Type', doc.mimeType);
  res.download(doc.filePath, path.basename(doc.filePath));
});

// Update metadata (admin only)
router.put('/:id', requireAuth, requireRole('admin'), async (req, res) => {
  const updates = { title: req.body.title, description: req.body.description, visibility: req.body.visibility };
  const doc = await Document.findByIdAndUpdate(req.params.id, updates, { new: true });
  if (!doc) return res.status(404).json({ message: 'Not found' });
  req.app.get('io').emit('documents:changed', { type: 'updated', id: doc._id.toString() });
  res.json(doc);
});

// Delete document (admin only)
router.delete('/:id', requireAuth, requireRole('admin'), async (req, res) => {
  const doc = await Document.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  try {
    if (doc.filePath && fs.existsSync(doc.filePath)) fs.unlinkSync(doc.filePath);
  } catch {}
  req.app.get('io').emit('documents:changed', { type: 'deleted', id: doc._id.toString() });
  res.json({ success: true });
});

export default router;


