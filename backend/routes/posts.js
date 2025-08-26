import express from "express";
import multer from "multer";
import path from "path";
import Post from "../models/Post.js";
import User from "../models/User.js";
import { authRequired } from "../middleware/auth.js";
import { body, validationResult } from "express-validator";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Rota aprimorada para o feed com paginação
router.get("/", authRequired, async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const me = await User.findById(req.userId);
  const users = [...me.friends, req.userId];

  const posts = await Post.find({ user: { $in: users }, sharedFrom: null })
    .populate("user", "name avatarUrl")
    .populate("comments.user", "name avatarUrl")
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(posts);
});

// Validação e sanitização na criação de posts
router.post("/", authRequired, body('text').notEmpty().trim().escape(), async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const post = await Post.create({ user: req.userId, text: req.body.text });
  res.status(201).json(await post.populate("user", "name avatarUrl"));
});

// Funcionalidade: Editar post
router.put("/:id", authRequired, body('text').notEmpty().trim().escape(), async (req, res) => {
  const post = await Post.findOne({ _id: req.params.id, user: req.userId });
  if (!post) return res.status(404).json({ error: "Post não encontrado ou não autorizado" });
  post.text = req.body.text;
  await post.save();
  res.json(post);
});

// Funcionalidade: Deletar post
router.delete("/:id", authRequired, async (req, res) => {
  const post = await Post.findOne({ _id: req.params.id, user: req.userId });
  if (!post) return res.status(404).json({ error: "Post não encontrado ou não autorizado" });
  await post.deleteOne();
  res.json({ message: "Post deletado" });
});

// Funcionalidade: Compartilhar post
router.post("/:id/share", authRequired, async (req, res) => {
  const originalPost = await Post.findById(req.params.id);
  if (!originalPost) return res.status(404).json({ error: "Post original não encontrado" });

  const sharedPost = await Post.create({
    user: req.userId,
    text: req.body.text || "",
    sharedFrom: originalPost._id
  });
  res.status(201).json(await sharedPost.populate("user", "name avatarUrl"));
});

export default router;