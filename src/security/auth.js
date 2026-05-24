const jwt = require("jsonwebtoken");

const accessTokenTtl = process.env.JWT_ACCESS_TOKEN_TTL || "15m";
const refreshTokenTtl = process.env.JWT_REFRESH_TOKEN_TTL || "7d";
const jwtSecret = process.env.JWT_SECRET || "trocar-este-segredo-em-producao";
const issuer = process.env.JWT_ISSUER || "ford-conecta";
const audience = process.env.JWT_AUDIENCE || "ford-conecta-api";

function signAccessToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
    },
    jwtSecret,
    {
      expiresIn: accessTokenTtl,
      issuer,
      audience,
    },
  );
}

function signRefreshToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      type: "refresh",
    },
    jwtSecret,
    {
      expiresIn: refreshTokenTtl,
      issuer,
      audience,p
    },
  );
}

function authenticate(req, _res, next) {
  const header = req.headers.authorization || "";
  const [type, token] = header.split(" ");

  if (type !== "Bearer" || !token) {
    const error = new Error("Autenticacao obrigatoria.");
    error.statusCode = 401;
    error.code = "UNAUTHORIZED";
    return next(error);
  }

  try {
    req.user = jwt.verify(token, jwtSecret, { issuer, audience });
    return next();
  } catch (_error) {
    const error = new Error("Token invalido ou expirado.");
    error.statusCode = 401;
    error.code = "UNAUTHORIZED";
    return next(error);
  }
}

function authorize(...roles) {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      const error = new Error("Permissao insuficiente para esta acao.");
      error.statusCode = 403;
      error.code = "FORBIDDEN";
      return next(error);
    }

    return next();
  };
}

module.exports = {
  authenticate,
  authorize,
  signAccessToken,
  signRefreshToken,
};

