import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchUser, fetchUserPosts } from "../api"; // Importações corrigidas
import PostCard from "../components/PostCard";
import CreatePost from "../components/CreatePost";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Profile() {
  const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);
  const { username } = useParams();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userRes = await fetchUser(username);
        setUser(userRes.data);

        const postsRes = await fetchUserPosts(username);
        setPosts(postsRes.data);
      } catch (error) {
        console.error("Falha ao buscar dados do perfil:", error);
      }
    };
    fetchUserData();
  }, [username]);

  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="flex-[9]">
          <div className="h-80 relative">
            <img
              className="w-full h-64 object-cover"
              src={user.coverPicture || "/assets/post/3.jpeg"}
              alt=""
            />
            <img
              className="w-36 h-36 rounded-full object-cover absolute left-0 right-0 m-auto top-36 border-4 border-white"
              src={user.profilePicture || "/assets/person/7.jpeg"}
              alt=""
            />
          </div>
          <div className="flex flex-col items-center justify-center">
            <h4 className="text-2xl font-bold">{user.username}</h4>
            <span className="font-light">{user.desc}</span>
          </div>
          <div className="flex p-4">
            <div className="flex-[9]">
              <CreatePost />
              {posts.map((p) => (
                <PostCard key={p._id} post={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
