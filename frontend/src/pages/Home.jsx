import { useEffect, useState, useCallback } from "react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import CreatePost from "../components/CreatePost.jsx";
import PostCard from "../components/PostCard.jsx";
import { api } from "../api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadPosts = useCallback(async () => {
    if (!hasMore) return;
    const { data } = await api.get(`/posts?page=${page}`);
    setPosts(prev => [...prev, ...data]);
    setHasMore(data.length > 0);
    setPage(prev => prev + 1);
  }, [page, hasMore]);

  useEffect(() => { loadPosts(); }, []);

  // Lógica para o infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop < document.documentElement.offsetHeight - 500) return;
      loadPosts();
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadPosts]);

  return (
    <div>
      <Navbar />
      <div className="container-healer grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-3"><Sidebar /></div>
        <div className="col-span-6 space-y-4">
          <CreatePost onCreated={() => { setPosts([]); setPage(1); loadPosts(); }} />
          {posts.map(p => <PostCard key={p._id} post={p} onChanged={() => { setPosts([]); setPage(1); loadPosts(); }} />)}
        </div>
        <div className="col-span-3"><div className="card p-4">Trends</div></div>
      </div>
    </div>
  );
}