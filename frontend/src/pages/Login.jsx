import { useContext, useRef } from "react";
import { login } from "../api"; // Importa a função de login da API centralizada.
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Login() {
  const email = useRef();
  const password = useRef();
  const { isFetching, dispatch } = useContext(AuthContext);

  const handleClick = async (e) => {
    e.preventDefault();
    dispatch({ type: "LOGIN_START" });
    try {
      const res = await login({
        email: email.current.value,
        password: password.current.value,
      });
      dispatch({ type: "LOGIN_SUCCESS", payload: res.data });
    } catch (err) {
      dispatch({ type: "LOGIN_FAILURE" });
    }
  };

  return (
    <div className="w-screen h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md m-4">
        <div className="bg-white shadow-md rounded-lg p-8">
          <h3 className="text-3xl font-bold text-blue-600 mb-2 text-center">Healer</h3>
          <span className="text-gray-600 mb-6 block text-center">
            Conecte-se com amigos e com o mundo ao seu redor no Healer.
          </span>
          <form onSubmit={handleClick} className="flex flex-col gap-4">
            <input
              placeholder="Email"
              type="email"
              required
              className="h-12 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-0 px-4"
              ref={email}
            />
            <input
              placeholder="Senha"
              type="password"
              required
              minLength="6"
              className="h-12 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-0 px-4"
              ref={password}
            />
            <button
              className="h-12 rounded-lg bg-blue-600 text-white text-xl font-medium hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
              type="submit"
              disabled={isFetching}
            >
              {isFetching ? "Carregando..." : "Entrar"}
            </button>
            <span className="text-center text-sm text-gray-600 hover:underline cursor-pointer">
              Esqueceu a senha?
            </span>
            <Link to="/register" className="w-3/4 mx-auto">
              <button className="h-12 w-full rounded-lg bg-green-500 text-white text-lg font-medium hover:bg-green-600 disabled:bg-green-300">
                Criar uma nova conta
              </button>
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
