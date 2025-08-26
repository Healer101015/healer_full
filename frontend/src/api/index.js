import axios from 'axios';

// Cria uma instância do Axios com a URL base da sua API.
const API = axios.create({ baseURL: 'http://localhost:8800/api' });

// Interceptor de requisição: será executado antes de cada chamada à API.
API.interceptors.request.use((req) => {
  // Pega o usuário do localStorage.
  const user = JSON.parse(localStorage.getItem('user'));

  // Se o usuário e o token existirem, anexa o token ao cabeçalho 'token'.
  if (user && user.accessToken) {
    req.headers.token = `Bearer ${user.accessToken}`;
  }

  return req;
});

// --- Funções da API ---

// Autenticação
export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);

// Usuários
// Adicionada função para buscar um usuário pelo nome de usuário ou ID.
export const fetchUser = (identifier) => {
  const param = identifier.includes('@') ? 'email' : 'username';
  return API.get(`/users?${param}=${identifier}`);
}

// Posts
export const fetchTimelinePosts = () => API.get('/posts/timeline/me');
export const fetchUserPosts = (username) => API.get(`/posts/profile/${username}`);
export const createPost = (newPost) => API.post('/posts', newPost);
export const likePost = (id) => API.put(`/posts/${id}/like`);
export const deletePost = (id) => API.delete(`/posts/${id}`);

export default API;
