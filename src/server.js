require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const { authLimiter, apiLimiter } = require("./security/rateLimit");
const { requestLogger } = require("./security/logger");
const { errorHandler, notFoundHandler } = require("./security/errorHandler");
const { verifyPayloadSignature } = require("./security/payloadSignature");
const authRoutes = require("./routes/auth.routes");
const clienteRoutes = require("./routes/clientes.routes");
const leadRoutes = require("./routes/leads.routes");
const predicaoRoutes = require("./routes/predicoes.routes");

const app = express();

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:19006")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origem nao autorizada por CORS."));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Authorization", "Content-Type", "X-Payload-Timestamp", "X-Payload-Signature"],
  }),
);
app.use(express.json({ limit: "100kb" }));
app.use(requestLogger);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authLimiter, authRoutes);
app.use("/clientes", apiLimiter, clienteRoutes);
app.use("/leads", apiLimiter, leadRoutes);
app.use("/predicoes", apiLimiter, verifyPayloadSignature, predicaoRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const port = Number(process.env.PORT || 3000);

app.listen(port, () => {
  console.log(`Ford Conecta API rodando na porta ${port}`);
});

