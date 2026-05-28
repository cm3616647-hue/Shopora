const express = require("express");

const router = express.Router();

const stripe = require("stripe")(
  process.env.STRIPE_SECRET_KEY
);

const Order = require(
  "../models/order.model"
);


// =======================================
// ✅ STRIPE WEBHOOK
// =======================================

router.post("/", async (req, res) => {

  const sig =
    req.headers["stripe-signature"];

  let event;

  try {

    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

  } catch (err) {

    console.log(
      "Webhook Error:",
      err.message
    );

    return res.status(400).send(
      `Webhook Error: ${err.message}`
    );
  }


  // =======================================
  // ✅ PAYMENT SUCCESS
  // =======================================

  if (
    event.type ===
    "checkout.session.completed"
  ) {

    const session =
      event.data.object;

    const cart = JSON.parse(
      session.metadata.cart
    );

    const userId =
      session.metadata.userId;

    await Order.create({

      user: userId || "guest",

      items: cart,

      total:
        session.amount_total / 100,

      paymentId:
        session.payment_intent,

      status: "paid",
    });

    console.log("✅ Order Saved");
  }

  res.json({
    received: true,
  });
});

module.exports = router;