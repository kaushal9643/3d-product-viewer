import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import modelRoutes from './routes/modelRoutes.js';
import settingRoutes from './routes/settingRoutes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
app.set('trust proxy', 1);
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use('/api/models', modelRoutes);
app.use('/api/settings', settingRoutes);
app.use(errorHandler);

connectDB()
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('Server running')))
  .catch((err) => console.error(err.message));