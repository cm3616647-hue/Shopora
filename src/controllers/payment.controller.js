const stripe = require("../services/stripe");

const Order = require("../models/order.model");


// =======================================
// ✅ CREATE CHECKOUT SESSION
// =======================================

exports.createCheckoutSession =
  async (req, res) => {

    try {

      const { cart } = req.body;


      // =======================================
      // ✅ VALIDATE CART
      // =======================================

      if (
        !cart ||
        !Array.isArray(cart) ||
        cart.length === 0
      ) {

        return res.status(400).json({
          message: "Cart is empty",
        });
      }


      // =======================================
      // ✅ CREATE ORDER
      // =======================================

      const order =
        await Order.create({

          user: req.user.id,

          items: cart,

          total: cart.reduce(
            (acc, item) =>
              acc +
              Number(item.price) *
              Number(item.qty),
            0
          ),

          status: "pending",
        });


      // =======================================
      // ✅ CREATE STRIPE SESSION
      // =======================================

      const session =
        await stripe.checkout.sessions.create({

          payment_method_types: ["card"],

          mode: "payment",

          line_items: cart.map(
            (item) => ({

              price_data: {

                currency: "inr",

                product_data: {
                  name: item.name,
                },

                unit_amount:
                  Number(item.price) * 100,
              },

              quantity:
                Number(item.qty),
            })
          ),

          success_url:
            "http://localhost:5173/success",

          cancel_url:
            "http://localhost:5173/cancel",

          metadata: {

            orderId:
              order._id.toString(),

            userId:
              req.user.id,
          },
        });


      // =======================================
      // ✅ SEND URL
      // =======================================

      res.status(200).json({
        url: session.url,
      });

    } catch (error) {

      console.log(
        "STRIPE ERROR:",
        error
      );

      res.status(500).json({
        message: error.message,
      });
    }
  };


// =======================================
// ✅ STRIPE WEBHOOK
// =======================================

exports.handleWebhook =
  async (req, res) => {

    const sig =
      req.headers[
        "stripe-signature"
      ];

    let event;

    try {

      event =
        stripe.webhooks.constructEvent(
          req.body,
          sig,
          process.env
            .STRIPE_WEBHOOK_SECRET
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

      const orderId =
        session.metadata.orderId;

      await Order.findByIdAndUpdate(
        orderId,
        {

          status: "paid",

          paymentId:
            session.payment_intent,
        }
      );

      console.log(
        "✅ Payment successful:",
        orderId
      );
    }


    // =======================================
    // ✅ PAYMENT FAILED
    // =======================================

    if (
      event.type ===
      "payment_intent.payment_failed"
    ) {

      const paymentIntent =
        event.data.object;

      const orderId =
        paymentIntent.metadata
          ?.orderId;

      if (orderId) {

        await Order.findByIdAndUpdate(
          orderId,
          {
            status: "failed",
          }
        );

        console.log(
          "❌ Payment failed:",
          orderId
        );
      }
    }


    // =======================================
    // ✅ RESPONSE
    // =======================================

    res.json({
      received: true,
    });
  };