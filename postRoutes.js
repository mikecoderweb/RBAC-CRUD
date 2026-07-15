const express = require('express');
const router = express.Router();

const { requireAuth, requireRole } = require('../middleware/auth');
const {
  getPublicPosts,
  createPost,
  getMyPosts,
  updatePost,
  deletePost,
  getAllPosts,
  togglePublic,
} = require('../controllers/postController');

router.get('/public', getPublicPosts);
router.post('/', requireAuth, createPost);
router.get('/me', requireAuth, getMyPosts);
router.put('/:id', requireAuth, updatePost);
router.delete('/:id', requireAuth, deletePost);
router.get('/', requireAuth, requireRole('admin'), getAllPosts);
router.patch('/:id/toggle-public', requireAuth, requireRole('admin'), togglePublic);

module.exports = router;
