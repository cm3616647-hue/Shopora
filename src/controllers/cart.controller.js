const Cart = require("../models/cart.model");

// ✅ Add to cart
const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    cart = new Cart({
      user: req.user.id,
      items: [{ product: productId, quantity }]
    });
  } else {
    cart.items.push({ product: productId, quantity });
  }

  await cart.save();

  res.json({ message: "Added to cart", cart });
};


// ✅ Get cart
const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");

  res.json(cart);
};


// ✅ Remove item
const removeFromCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id });

  cart.items = cart.items.filter(
    item => item.product.toString() !== req.params.productId
  );

  await cart.save();

  res.json({ message: "Item removed", cart });
};

module.exports = {
  addToCart,
  getCart,
  removeFromCart
};