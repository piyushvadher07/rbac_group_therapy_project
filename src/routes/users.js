import express from 'express';
import auth from '../middleware/auth.js';
import { permit } from '../middleware/roles.js';
import User from '../models/User.js';

const router = express.Router();

// Admin: list users
router.get('/', auth, permit('Admin'), async (req,res)=>{
  const users = await User.find().select('-password');
  res.json(users);
});

// Admin: change role
router.put('/:id/role', auth, permit('Admin'), async (req,res)=>{
  const { role } = req.body;
  if(!['Admin','Editor','User'].includes(role)) return res.status(400).json({ msg: 'Invalid role' });
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
  res.json(user);
});

export default router;
