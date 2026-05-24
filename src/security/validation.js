const { z } = require("zod");

const htmlTagPattern = /<[^>]*>/;
const commandInjectionPattern = /[;&|`$<>]/;
const vinPattern = /^[A-HJ-NPR-Z0-9]{17}$/;

function safeText(min, max) {
  return z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine((value) => !htmlTagPattern.test(value), "HTML nao permitido.")
    .refine((value) => !commandInjectionPattern.test(value), "Caracteres invalidos.");
}

function validate(schema, source = "body") {
  return (req, _res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const error = new Error("Dados enviados em formato invalido.");
      error.statusCode = 400;
      error.code = "VALIDATION_ERROR";
      return next(error);
    }

    req[source] = result.data;
    return next();
  };
}

const loginSchema = z.object({
  email: z.string().trim().email().max(120).toLowerCase(),
  password: z.string().min(8).max(128),
});

const clienteQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(500).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  riscoEvasao: z.enum(["baixo", "medio", "alto"]).optional(),
});

const clienteParamsSchema = z.object({
  clienteId: z.string().regex(/^cli_[A-Za-z0-9]{8,40}$/),
});

const predicaoSchema = z.object({
  vin: z.string().trim().toUpperCase().regex(vinPattern),
  marca: safeText(2, 40),
  modelo: safeText(1, 60),
  versao: safeText(1, 80),
  anoModelo: z.number().int().min(1990).max(2027),
});

const leadSchema = z.object({
  clienteId: z.string().regex(/^cli_[A-Za-z0-9]{8,40}$/),
  tipoAcao: z.enum(["lembrete", "oferta", "contato_consultor"]),
  prioridade: z.enum(["baixa", "media", "alta"]),
  observacao: safeText(0, 500).optional(),
});

module.exports = {
  validate,
  loginSchema,
  clienteQuerySchema,
  clienteParamsSchema,
  predicaoSchema,
  leadSchema,
};

