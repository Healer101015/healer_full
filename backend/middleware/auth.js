const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  // Pega o cabeçalho de autorização (esperado: 'Bearer TOKEN')
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.split(" ")[1];

    // Verifica o token
    jwt.verify(token, process.env.JWT_SEC, (err, user) => {
      if (err) {
        return res.status(403).json("O token não é válido!");
      }
      req.user = user; // anexa o payload ao req
      next();
    });
  } else {
    return res.status(401).json("Você não está autenticado!");
  }
};

module.exports = auth;
