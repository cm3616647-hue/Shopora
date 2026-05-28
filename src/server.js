require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const productRoutes = require("./routes/product.routes");
const paymentRoutes = require("./routes/payment.routes");
const cartRoutes = require("./routes/cart.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

const PORT = process.env.PORT || 5000;


// =======================================
// CONNECT DATABASE
// =======================================

connectDB();


// =======================================
// STRIPE WEBHOOK
// =======================================

app.use(
  "/api/payment/webhook",
  express.raw({ type: "application/json" })
);


// =======================================
// CORS
// =======================================

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);


// =======================================
// BODY PARSER
// =======================================

app.use(express.json());


// =======================================
// ROUTES
// =======================================

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/payment", paymentRoutes);


// =======================================
// SERVER
// =======================================

app.listen(PORT, () => {
  console.log(`🚀 Server running on ${PORT}`);
});