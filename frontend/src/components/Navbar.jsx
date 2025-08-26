import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../api";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(() => {
      api.get(`/users/search?q=${searchQuery}`).then(r => setSearchResults(r.data));
    }, 300); // Debounce para evitar muitas requisições
    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <div className="bg-white border-b shadow-sm sticky top-0 z-10">
      <div className="container-healer flex items-center justify-between py-2">
        <Link to="/" className="font-bold text-xl">Healer</Link>
        <div className="relative">
          <input
            placeholder="Pesquisar..."
            className="bg-gray-100 rounded px-3 py-1 w-64"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          {searchResults.length > 0 && (
            <div className="absolute bg-white shadow-lg rounded mt-1 w-full">
              {searchResults.map(user => (
                <Link to={`/profile/${user._id}`} key={user._id} className="p-2 flex items-center gap-2 hover:bg-gray-100">
                  <img src={user.avatarUrl || 'https://via.placeholder.com/32'} className="w-8 h-8 rounded-full" />
                  <span>{user.name}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
        {/* ...resto do Navbar... */}
      </div>
    </div>
  );
}