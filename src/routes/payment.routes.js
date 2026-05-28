const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth.middleware");

const {
  createCheckoutSession,
  handleWebhook,
} = require("../controllers/payment.controller");


// =======================================
// ✅ CREATE CHECKOUT SESSION
// =======================================

router.post(
  "/create-checkout-session",
  auth,
  createCheckoutSession
);


// =======================================
// ✅ STRIPE WEBHOOK
// =======================================

router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  handleWebhook
);

module.exports = router;