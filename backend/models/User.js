import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatarUrl: { type: String, default: "" },
  // Funcionalidade: Foto de capa para perfis
  coverUrl: { type: String, default: "" },
  bio: { type: String, default: "" },
  friends: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  friendRequests: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  // Funcionalidade: Rastreamento de usuários bloqueados
  blockedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  // Funcionalidade: Privacidade do perfil
  isPrivate: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("User", UserSchema);