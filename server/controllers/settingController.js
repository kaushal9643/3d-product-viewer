import Setting from '../models/Setting.js';

export const saveSetting = async (req, res) => {
  const { backgroundColor, wireframe } = req.body;
  res.status(201).json(await Setting.create({ backgroundColor, wireframe }));
};

export const getSettings = async (req, res) => {
  res.json(await Setting.find().sort({ createdAt: -1 }).limit(20));
};