import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { format } from "timeago.js";
import { AuthContext } from "../context/AuthContext";
import { likePost } from "../api"; // Importa a função da API

export default function PostCard({ post }) {
  const [like, setLike] = useState(post.likes.length);
  const [isLiked, setIsLiked] = useState(false);
  const { user: currentUser } = useContext(AuthContext);

  useEffect(() => {
    // Verifica se o usuário atual já curtiu o post
    setIsLiked(post.likes.includes(currentUser._id));
  }, [currentUser._id, post.likes]);

  const likeHandler = async () => {
    try {
      // Chama a API para curtir/descurtir. O backend sabe quem é o usuário.
      await likePost(post._id);
      setLike(isLiked ? like - 1 : like + 1);
      setIsLiked(!isLiked);
    } catch (err) {
      console.error("Falha ao curtir o post:", err)
    }
  };

  return (
    <div className="w-full rounded-lg shadow-md my-8">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link to={`/profile/${post.username}`}>
              <img
                className="w-8 h-8 rounded-full object-cover"
                src={post.userProfilePicture || "/path/to/default/avatar.png"}
                alt=""
              />
            </Link>
            <span className="font-medium mx-2">{post.username}</span>
            <span className="text-xs text-gray-500">{format(post.createdAt)}</span>
          </div>
          <div>{/* Ícone de mais opções */}</div>
        </div>
        <div className="my-4">
          <span>{post?.desc}</span>
          <img className="mt-4 max-h-96 w-full object-contain" src={post.img || ""} alt="" />
        </div>
        <div className="flex items-center">
          <img
            className="w-6 h-6 mr-1 cursor-pointer"
            src="/assets/like.png"
            onClick={likeHandler}
            alt="Like"
          />
          <img
            className="w-6 h-6 mr-1 cursor-pointer"
            src="/assets/heart.png"
            onClick={likeHandler}
            alt="Heart"
          />
          <span className="text-sm">{like} pessoas curtiram</span>
        </div>
      </div>
    </div>
  );
}
