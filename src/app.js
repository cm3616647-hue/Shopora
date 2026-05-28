require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/product.routes");
const cartRoutes = require("./routes/cart.routes");
const orderRoutes = require("./routes/order.routes");
const webhookRoutes = require("./routes/webhook.routes");
const uploadRoutes = require("./routes/upload.routes");

const app = express();


// =======================================
// ✅ STRIPE WEBHOOK FIRST
// =======================================

app.use(
  "/api/webhook",
  express.raw({ type: "application/json" }),
  webhookRoutes
);


// =======================================
// ✅ NORMAL MIDDLEWARES
// =======================================

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());


// =======================================
// ✅ STATIC FOLDER
// =======================================

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "../uploads")
  )
);


// =======================================
// ✅ ROUTES
// =======================================

app.use("/api/auth", authRoutes);

app.use(
  "/api/products",
  productRoutes
);

app.use("/api/cart", cartRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/upload", uploadRoutes);


// =======================================
// ✅ TEST ROUTE
// =======================================

app.get("/", (req, res) => {
  res.send("API Running...");
});

module.exports = app;