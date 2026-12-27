import { Router } from 'express';
import upload from '../middleware/upload.js';
import { uploadModel } from '../controllers/modelController.js';

const router = Router();
router.post('/', upload.single('model'), uploadModel);
export default router;