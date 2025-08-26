import { useContext } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";

function App() {
  const { user } = useContext(AuthContext);

  return (
    // O Router foi movido para main.jsx, mas o conteúdo das rotas fica aqui.
    // A sintaxe foi atualizada para a v6 do react-router-dom.
    <Routes>
      <Route
        path="/"
        element={user ? <Home /> : <Navigate to="/register" />}
      />
      <Route
        path="/login"
        element={user ? <Navigate to="/" /> : <Login />}
      />
      <Route
        path="/register"
        element={user ? <Navigate to="/" /> : <Register />}
      />
      <Route path="/profile/:username" element={<Profile />} />
    </Routes>
  );
}

export default App;
