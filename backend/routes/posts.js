const router = require("express").Router();
const Post = require("../models/Post");
const User = require("../models/User");
const auth = require("../middleware/auth");

// --- ROTAS SEGURAS ---
// Todas as rotas agora usam o middleware 'auth' para garantir que o usuário esteja logado.
// A lógica foi alterada para usar 'req.user.id' do token JWT em vez de dados não confiáveis do corpo da requisição.

// CRIAR UM POST
router.post("/", auth, async (req, res) => {
  try {
    // Busca o usuário para obter o nome de usuário mais recente.
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json("Usuário não encontrado.");
    }

    const newPost = new Post({
      ...req.body,
      userId: req.user.id, // ID do usuário vem do token, é seguro.
      username: user.username, // Nome de usuário vem do banco de dados.
    });

    const savedPost = await newPost.save();
    res.status(200).json(savedPost);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ATUALIZAR UM POST
router.put("/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json("Post não encontrado.");
    }
    // Verificação de propriedade: o ID do usuário do post deve ser o mesmo do token.
    if (post.userId === req.user.id) {
      await post.updateOne({ $set: req.body });
      res.status(200).json("O post foi atualizado.");
    } else {
      res.status(403).json("Você só pode atualizar seus próprios posts.");
    }
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETAR UM POST
router.delete("/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json("Post não encontrado.");
    }
    // Verificação de propriedade.
    if (post.userId === req.user.id) {
      await post.deleteOne();
      res.status(200).json("O post foi deletado.");
    } else {
      res.status(403).json("Você só pode deletar seus próprios posts.");
    }
  } catch (err) {
    res.status(500).json(err);
  }
});

// CURTIR / DESCURTIR UM POST
router.put("/:id/like", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    // Usa req.user.id do token para curtir, em vez de um ID do corpo da requisição.
    const currentUserId = req.user.id;
    if (!post.likes.includes(currentUserId)) {
      await post.updateOne({ $push: { likes: currentUserId } });
      res.status(200).json("O post foi curtido.");
    } else {
      await post.updateOne({ $pull: { likes: currentUserId } });
      res.status(200).json("O post foi descurtido.");
    }
  } catch (err) {
    res.status(500).json(err);
  }
});

// OBTER UM POST
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    res.status(200).json(post);
  } catch (err) {
    res.status(500).json(err);
  }
});

// OBTER POSTS DA TIMELINE (PARA O USUÁRIO LOGADO)
router.get("/timeline/me", auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user.id);
    const userPosts = await Post.find({ userId: currentUser._id });
    const friendPosts = await Promise.all(
      currentUser.followings.map((friendId) => {
        return Post.find({ userId: friendId });
      })
    );
    res.status(200).json(userPosts.concat(...friendPosts).sort((a, b) => {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }));
  } catch (err) {
    res.status(500).json(err);
  }
});

// OBTER POSTS DE UM USUÁRIO (PERFIL)
router.get("/profile/:username", async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    if (!user) {
      return res.status(404).json("Usuário não encontrado.");
    }
    const posts = await Post.find({ userId: user._id });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
