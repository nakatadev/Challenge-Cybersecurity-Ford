const express = require("express");

const { authenticate, authorize } = require("../security/auth");
const { validate, clienteQuerySchema, clienteParamsSchema } = require("../security/validation");
const { audit } = require("../security/logger");
const { clientes } = require("../data/clientes");

const router = express.Router();

router.get(
  "/",
  authenticate,
  authorize("analista", "administrador"),
  validate(clienteQuerySchema, "query"),
  (req, res) => {
    const { page, limit, riscoEvasao } = req.query;
    const filtered = riscoEvasao ? clientes.filter((cliente) => cliente.riscoEvasao === riscoEvasao) : clientes;
    const start = (page - 1) * limit;
    const items = filtered.slice(start, start + limit).map(({ historicoManutencao, ...cliente }) => cliente);

    audit("clientes.listed", req, { count: items.length, riscoEvasao });

    res.json({
      items,
      page,
      limit,
      total: filtered.length,
    });
  },
);

router.get(
  "/:clienteId",
  authenticate,
  authorize("analista", "administrador"),
  validate(clienteParamsSchema, "params"),
  (req, res, next) => {
    const cliente = clientes.find((item) => item.clienteId === req.params.clienteId);

    if (!cliente) {
      const error = new Error("Cliente nao encontrado.");
      error.statusCode = 404;
      error.code = "NOT_FOUND";
      return next(error);
    }

    audit("clientes.viewed", req, { clienteId: cliente.clienteId });
    return res.json(cliente);
  },
);

module.exports = router;

