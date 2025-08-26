import { useState } from "react";
import { api } from "../api";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function PostCard({ post, onChanged }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(post.text);

  async function deletePost() {
    if (window.confirm("Tem certeza que quer deletar este post?")) {
      await api.delete(`/posts/${post._id}`);
      onChanged && onChanged();
    }
  }

  async function handleEdit() {
    await api.put(`/posts/${post._id}`, { text: editText });
    setIsEditing(false);
    onChanged && onChanged();
  }

  return (
    <div className="card p-4">
      {/* ...código do cabeçalho do post... */}
      {isEditing ? (
        <textarea value={editText} onChange={e => setEditText(e.target.value)} className="w-full border rounded p-2 my-2"></textarea>
      ) : (
        <p className="mb-2">{post.text}</p>
      )}
      {/* ...código de mídia... */}
      <div className="flex justify-end gap-2">
        {isEditing ? (
          <button onClick={handleEdit} className="text-sm text-blue-500">Salvar</button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="text-sm">Editar</button>
        )}
        <button onClick={deletePost} className="text-sm text-red-500">Deletar</button>
      </div>
      {/* ...código de likes e comentários... */}
    </div>
  );
}