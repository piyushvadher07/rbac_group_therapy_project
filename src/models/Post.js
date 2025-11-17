import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  title: String,
  body: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  externalId: { type: Number, index: true }, // used for incremental import
}, { timestamps: true });

export default mongoose.model('Post', postSchema);
