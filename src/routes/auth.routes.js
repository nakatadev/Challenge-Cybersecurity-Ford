const express = require("express");
const bcrypt = require("bcryptjs");

const { validate, loginSchema } = require("../security/validation");
const { signAccessToken, signRefreshToken } = require("../security/auth");
const { audit } = require("../security/logger");
const { findUserByEmail } = require("../data/users");

const router = express.Router();

router.post("/login", validate(loginSchema), async (req, res, next) => {
  const { email, password } = req.body;
  const user = findUserByEmail(email);
  const validPassword = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!user || !validPassword) {
    audit("auth.login_failed", req, { emailDomain: email.split("@")[1] });

    const error = new Error("Credenciais invalidas.");
    error.statusCode = 401;
    error.code = "UNAUTHORIZED";
    return next(error);
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  audit("auth.login_success", req, { userId: user.id, role: user.role });

  return res.json({
    accessToken,
    refreshToken,
    expiresIn: 900,
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
    },
  });
});

module.exports = router;

