const Post = require('../models/Post');
const findPostAndCheckOwnership = async (req) => {
  const post = await Post.findById(req.params.id);
  if (!post) return { notFound: true };
  if (req.user.role === 'admin') {
    return { post, allowed: true };
  }
  const allowed = post.owner.toString() === req.user._id.toString();
  return { post, allowed };
};

exports.getPublicPosts = async (req, res) => {
  try {
    const posts = await Post.find({ isPublic: true }).populate('owner', 'username role');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { title, content, isPublic } = req.body;

    const post = await Post.create({
      title,
      content,
      isPublic: isPublic !== undefined ? isPublic : true,
      owner: req.user._id,
    });

    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ owner: req.user._id });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const { post, allowed, notFound } = await findPostAndCheckOwnership(req);

    if (notFound) {
      return res.status(404).json({ error: 'Post topilmadi' });
    }

    if (!allowed) {
      return res.status(403).json({ error: 'Sizga ruxsat yo‘q (owner emas)' });
    }

    const { title, content, isPublic } = req.body;
    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;
    if (isPublic !== undefined) post.isPublic = isPublic;

    await post.save();
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const { post, allowed, notFound } = await findPostAndCheckOwnership(req);

    if (notFound) {
      return res.status(404).json({ error: 'Post topilmadi' });
    }

    if (!allowed) {
      return res.status(403).json({ error: 'Sizga ruxsat yo‘q (owner emas)' });
    }

    await post.deleteOne();
    res.json({ message: 'Post o‘chirildi' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('owner', 'username role');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.togglePublic = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post topilmadi' });
    }

    post.isPublic = !post.isPublic;
    await post.save();

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
