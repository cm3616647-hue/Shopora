const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const upload = require("../middleware/upload");

const {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");


// ==============================
// PUBLIC ROUTES
// ==============================

// Get all products
router.get("/", getProducts);

// Get single product
router.get("/:id", getSingleProduct);


// ==============================
// ADMIN ROUTES
// ==============================

// Create product
router.post(
  "/",
  auth,
  role("admin"),
  upload.single("image"),
  createProduct
);

// Update product
router.put(
  "/:id",
  auth,
  role("admin"),
  upload.single("image"),
  updateProduct
);

// Delete product
router.delete(
  "/:id",
  auth,
  role("admin"),
  deleteProduct
);

module.exports = router;