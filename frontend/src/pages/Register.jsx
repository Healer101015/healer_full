import { useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../api"; // Importação corrigida para usar a função 'register'

export default function Register() {
  const username = useRef();
  const email = useRef();
  const password = useRef();
  const passwordAgain = useRef();
  const navigate = useNavigate();

  const handleClick = async (e) => {
    e.preventDefault();
    if (passwordAgain.current.value !== password.current.value) {
      passwordAgain.current.setCustomValidity("As senhas não correspondem!");
    } else {
      const user = {
        username: username.current.value,
        email: email.current.value,
        password: password.current.value,
      };
      try {
        // Lógica corrigida para usar a função 'register' da API
        await register(user);
        navigate("/login");
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <div className="w-screen h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md m-4">
        <div className="bg-white shadow-md rounded-lg p-8">
          <h3 className="text-3xl font-bold text-blue-600 mb-2 text-center">Healer</h3>
          <span className="text-gray-600 mb-6 block text-center">
            Crie sua conta para se conectar no Healer.
          </span>
          <form onSubmit={handleClick} className="flex flex-col gap-4">
            <input placeholder="Nome de usuário" ref={username} required className="h-12 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-0 px-4" />
            <input placeholder="Email" ref={email} required type="email" className="h-12 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-0 px-4" />
            <input placeholder="Senha" ref={password} required type="password" minLength="6" className="h-12 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-0 px-4" />
            <input placeholder="Confirme a Senha" ref={passwordAgain} required type="password" className="h-12 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-0 px-4" />
            <button className="h-12 rounded-lg bg-blue-600 text-white text-xl font-medium hover:bg-blue-700" type="submit">
              Cadastrar
            </button>
            <Link to="/login" className="w-3/4 mx-auto">
              <button className="h-12 w-full rounded-lg bg-green-500 text-white text-lg font-medium hover:bg-green-600">
                Já tem uma conta? Entrar
              </button>
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
