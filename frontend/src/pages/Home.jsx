import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { fetchTimelinePosts, fetchUserPosts } from "../api"; // Importa as funções da API
import PostCard from "../components/PostCard";
import CreatePost from "../components/CreatePost";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Home({ username }) {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // A lógica agora usa as funções da API centralizada e a rota segura da timeline.
        const res = username
          ? await fetchUserPosts(username)
          : await fetchTimelinePosts();
        setPosts(res.data);
      } catch (error) {
        console.error("Falha ao buscar posts:", error);
      }
    };
    fetchPosts();
  }, [username, user._id]);

  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="flex-[9] p-4">
          <CreatePost />
          {posts.map((p) => (
            <PostCard key={p._id} post={p} />
          ))}
        </div>
      </div>
    </>
  );
}
