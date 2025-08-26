const mongoose = require("mongoose");

// O esquema de Post foi atualizado para incluir o userId.
// Esta é uma maneira muito mais robusta e segura de associar posts a usuários
// do que usar apenas o nome de usuário, que pode mudar.
const PostSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
      max: 500,
    },
    img: {
      type: String,
    },
    likes: {
      type: Array,
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", PostSchema);
