const express = require("express");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || "";

app.use(express.json());

/**
 * Verify the webhook signature if a secret is configured.
 * Expects the signature in the `x-webhook-signature` header
 * as a hex-encoded HMAC-SHA256 digest of the raw body.
 */
function verifySignature(req, res, next) {
  if (!WEBHOOK_SECRET) {
    return next();
  }

  const signature = req.headers["x-webhook-signature"];
  if (!signature) {
    return res.status(401).json({ error: "Missing signature header" });
  }

  const expected = crypto
    .createHmac("sha256", WEBHOOK_SECRET)
    .update(JSON.stringify(req.body))
    .digest("hex");

  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
    return res.status(401).json({ error: "Invalid signature" });
  }

  next();
}

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Webhook endpoint
app.post("/webhook", verifySignature, (req, res) => {
  const event = req.headers["x-webhook-event"] || "unknown";
  const id = req.headers["x-webhook-id"] || crypto.randomUUID();

  console.log(`[${new Date().toISOString()}] Received webhook — event: ${event}, id: ${id}`);
  console.log(JSON.stringify(req.body, null, 2));

  // -------------------------------------------------------
  // Add your own event-handling logic here.
  // For example:
  //
  //   if (event === "order.created") { ... }
  //   if (event === "user.signup")   { ... }
  // -------------------------------------------------------

  res.status(200).json({ received: true, id });
});

app.listen(PORT, () => {
  console.log(`Webhook server listening on port ${PORT}`);
});
