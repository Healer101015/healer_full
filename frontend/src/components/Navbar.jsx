import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
// A importação incorreta da API foi removida.

export default function Navbar() {
  const { user } = useContext(AuthContext);

  return (
    <div className="h-12 w-full bg-blue-500 flex items-center sticky top-0 z-50">
      <div className="flex-[3]">
        <Link to="/" style={{ textDecoration: "none" }}>
          <span className="text-2xl ml-5 font-bold text-white cursor-pointer">
            Healer
          </span>
        </Link>
      </div>

      <div className="flex-[5]">
        <div className="w-full h-8 bg-white rounded-full flex items-center">
          <span className="material-icons text-xl ml-2">search</span>
          <input
            placeholder="Pesquisar por amigos, posts ou vídeos"
            className="border-none w-10/12 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex-[4] flex items-center justify-around text-white">
        <div className="space-x-4">
          <span className="cursor-pointer">Homepage</span>
          <span className="cursor-pointer">Timeline</span>
        </div>
        <div className="flex space-x-4">
          {/* Icons */}
        </div>
        <Link to={`/profile/${user.username}`}>
          <img
            src={user.profilePicture || "/assets/person/1.jpeg"}
            alt=""
            className="w-8 h-8 rounded-full object-cover cursor-pointer"
          />
        </Link>
      </div>
    </div>
  );
}
