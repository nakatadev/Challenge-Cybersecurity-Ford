const crypto = require("crypto");

function verifyPayloadSignature(req, _res, next) {
  const secret = process.env.PAYLOAD_HMAC_SECRET;

  if (!secret) {
    return next();
  }

  const timestamp = req.headers["x-payload-timestamp"];
  const signature = req.headers["x-payload-signature"];

  if (!timestamp || !signature) {
    const error = new Error("Assinatura do payload obrigatoria.");
    error.statusCode = 401;
    error.code = "INVALID_PAYLOAD_SIGNATURE";
    return next(error);
  }

  const requestTime = Date.parse(timestamp);
  const now = Date.now();

  if (Number.isNaN(requestTime) || Math.abs(now - requestTime) > 5 * 60 * 1000) {
    const error = new Error("Timestamp do payload invalido.");
    error.statusCode = 401;
    error.code = "INVALID_PAYLOAD_SIGNATURE";
    return next(error);
  }

  const payload = `${req.method}:${req.originalUrl}:${timestamp}:${JSON.stringify(req.body || {})}`;
  const expected = `sha256=${crypto.createHmac("sha256", secret).update(payload).digest("hex")}`;
  const received = Buffer.from(signature);
  const calculated = Buffer.from(expected);

  if (received.length !== calculated.length || !crypto.timingSafeEqual(received, calculated)) {
    const error = new Error("Assinatura do payload invalida.");
    error.statusCode = 401;
    error.code = "INVALID_PAYLOAD_SIGNATURE";
    return next(error);
  }

  return next();
}

module.exports = {
  verifyPayloadSignature,
};

