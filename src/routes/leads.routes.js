const express = require("express");
const crypto = require("crypto");

const { authenticate, authorize } = require("../security/auth");
const { validate, leadSchema } = require("../security/validation");
const { audit } = require("../security/logger");

const router = express.Router();

router.post("/", authenticate, authorize("analista", "administrador"), validate(leadSchema), (req, res) => {
  const leadId = `lead_${crypto.randomUUID()}`;

  audit("lead.created", req, {
    leadId,
    clienteId: req.body.clienteId,
    tipoAcao: req.body.tipoAcao,
    prioridade: req.body.prioridade,
  });

  res.status(201).json({ leadId });
});

module.exports = router;

