import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: 'uploads',
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname).toLowerCase()),
});

export default multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    /\.(glb|gltf)$/i.test(file.originalname)
      ? cb(null, true)
      : cb(Object.assign(new Error('Only .glb or .gltf files'), { status: 400 })),
});