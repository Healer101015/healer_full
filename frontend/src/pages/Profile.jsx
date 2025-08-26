import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import PostCard from "../components/PostCard.jsx";
import { api } from "../api";

export default function Profile() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  async function load() { const { data } = await api.get(`/users/${id}`); setData(data); }
  useEffect(() => { load(); }, [id]);

  if (!data) return <div>Carregando...</div>;

  return (
    <div>
      <Navbar />
      {/* Componente de Cabeçalho do Perfil com Foto de Capa */}
      <div className="h-48 bg-gray-300" style={{ backgroundImage: `url(${data.user.coverUrl})` }}></div>
      <div className="container-healer mt-6">
        <div className="card p-6 mb-6 flex items-center gap-4 -mt-16 bg-white">
          <img src={data.user.avatarUrl || 'https://via.placeholder.com/80'} className="w-20 h-20 rounded-full border-4 border-white" />
          <div>
            <div className="text-2xl font-bold">{data.user.name}</div>
            <div className="text-gray-600">{data.user.bio}</div>
            {/* Exibe amigos em comum */}
            <div className="text-sm text-gray-500">{data.commonFriends.length} amigos em comum</div>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-8 space-y-4">
            {data.posts.map(p => <PostCard key={p._id} post={{ ...p, user: data.user }} onChanged={load} />)}
          </div>
          <div className="col-span-4">
            <div className="card p-4">
              <h3 className="font-bold">Amigos</h3>
              {/* Lista de amigos aqui */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}