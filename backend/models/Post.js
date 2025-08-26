// src/models/Post.js
import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  text: { type: String, required: true },
  // Funcionalidade: Respostas a comentários (aninhamento)
  replies: [{ type: mongoose.Schema.Types.ObjectId, ref: "Comment" }]
}, { timestamps: true });

const PostSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  text: { type: String, default: "" },
  mediaUrl: { type: String, default: "" },
  mediaType: { type: String, enum: ["image", "video", ""], default: "" },
  // Funcionalidade: Reações diversas, não apenas "like"
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  reactions: {
    love: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    haha: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    wow: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    sad: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    angry: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
  },
  // Funcionalidade: Posts compartilhados
  sharedFrom: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
  comments: [CommentSchema]
}, { timestamps: true });

export default mongoose.model("Post", PostSchema);