import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    filePath: { type: String, required: true },
    mimeType: { type: String, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    visibility: { type: String, enum: ['public', 'students', 'private'], default: 'students' }
  },
  { timestamps: true }
);

export const Document = mongoose.model('Document', documentSchema);


