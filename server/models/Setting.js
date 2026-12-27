import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  backgroundColor: { type: String, required: true, match: /^#[0-9a-f]{6}$/i },
  wireframe: { type: Boolean, required: true },
}, { timestamps: true });

export default mongoose.model('Setting', schema);