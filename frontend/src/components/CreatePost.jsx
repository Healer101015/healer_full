import { useContext, useRef, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { createPost } from "../api"; // Importa a função da API

export default function CreatePost() {
  const { user } = useContext(AuthContext);
  const desc = useRef();
  const [file, setFile] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();
    const newPost = {
      // O frontend só precisa enviar a descrição.
      // O backend cuidará de adicionar o userId e o username com base no token.
      desc: desc.current.value,
    };
    if (file) {
      // Lógica para upload de arquivo (ex: para Firebase, AWS S3) iria aqui.
      // Após o upload, você adicionaria o URL da imagem a newPost.img.
      // Exemplo:
      // const imageUrl = await uploadFile(file);
      // newPost.img = imageUrl;
      console.log("Lógica de upload de arquivo a ser implementada.");
    }
    try {
      await createPost(newPost);
      window.location.reload(); // Recarrega para ver o novo post
    } catch (err) {
      console.error("Falha ao criar o post:", err);
    }
  };

  return (
    <div className="w-full rounded-lg shadow-md p-4 mb-6">
      <div className="flex items-center">
        <img
          className="w-12 h-12 rounded-full object-cover mr-4"
          src={user.profilePicture || "/path/to/default/avatar.png"}
          alt=""
        />
        <input
          placeholder={`No que você está pensando, ${user.username}?`}
          className="w-full focus:outline-none"
          ref={desc}
        />
      </div>
      <hr className="my-4" />
      <form className="flex items-center justify-between" onSubmit={submitHandler}>
        <div className="flex">
          {/* Opções para adicionar foto, tag, etc. */}
        </div>
        <button className="bg-green-500 text-white font-medium rounded-md py-2 px-4 hover:bg-green-600" type="submit">
          Compartilhar
        </button>
      </form>
    </div>
  );
}
