import { Router } from 'express';
import { saveSetting, getSettings } from '../controllers/settingController.js';

const router = Router();
router.route('/').get(getSettings).post(saveSetting);
export default router;