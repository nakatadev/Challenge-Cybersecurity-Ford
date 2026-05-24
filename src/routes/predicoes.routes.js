const express = require("express");

const { authenticate, authorize } = require("../security/auth");
const { validate, predicaoSchema } = require("../security/validation");
const { audit } = require("../security/logger");

const router = express.Router();

router.post("/", authenticate, authorize("analista", "administrador"), validate(predicaoSchema), (req, res) => {
  const score = req.body.anoModelo < 2020 ? 0.78 : 0.36;
  const riscoEvasao = score >= 0.7 ? "alto" : score >= 0.4 ? "medio" : "baixo";
  const perfil = riscoEvasao === "alto" ? "abandono" : "fiel";

  audit("predicao.created", req, {
    vinPrefix: req.body.vin.slice(0, 3),
    modelo: req.body.modelo,
    riscoEvasao,
  });

  res.json({
    perfil,
    riscoEvasao,
    score,
  });
});

module.exports = router;

