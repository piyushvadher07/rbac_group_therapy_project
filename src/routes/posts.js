import express from 'express';
import auth from '../middleware/auth.js';
import { permit } from '../middleware/roles.js';
import Post from '../models/Post.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Public for authenticated users: list posts
router.get('/', auth, async (req,res)=>{
  const posts = await Post.find().populate('author', 'firstName lastName email');
  res.json(posts);
});

// Editor+: create post
router.post('/', auth, permit('Editor','Admin'), [
  body('title').notEmpty(),
  body('body').notEmpty()
], async (req,res)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { title, body: bodyText } = req.body;
  const post = new Post({ title, body: bodyText, author: req.user.id });
  await post.save();
  res.json(post);
});

// Editor+: edit post
router.put('/:id', auth, permit('Editor','Admin'), async (req,res)=>{
  const post = await Post.findById(req.params.id);
  if(!post) return res.status(404).json({ msg: 'Post not found' });
  if(post.author.toString() !== req.user.id && req.user.role !== 'Admin'){
    // only owner editor or admin can edit
    return res.status(403).json({ msg: 'Not allowed' });
  }
  post.title = req.body.title ?? post.title;
  post.body = req.body.body ?? post.body;
  await post.save();
  res.json(post);
});

// Admin only: delete post
router.delete('/:id', auth, permit('Admin'), async (req,res)=>{
  const post = await Post.findByIdAndDelete(req.params.id);
  if(!post) return res.status(404).json({ msg: 'Post not found' });
  res.json({ msg: 'Deleted' });
});

export default router;
