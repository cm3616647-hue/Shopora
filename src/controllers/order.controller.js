// src/controllers/order.controller.js
const Order = require("../models/order.model");

exports.createOrder = async (req, res) => {
    try {
        const { items } = req.body;

        const totalAmount = items.reduce((acc, item) => {
            return acc + item.price * item.quantity;
        }, 0);

        const order = await Order.create({
            user: req.user.id,
            items,
            totalAmount
        });

        res.status(201).json(order);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
const cloudinary = require("../config/cloudinary");

exports.uploadImage = async (req, res) => {
    try {
        const file = req.file;

        const result = await cloudinary.uploader.upload_stream(
            { resource_type: "image" },
            (error, result) => {
                if (error) {
                    return res.status(500).json({ error });
                }
                res.json({ url: result.secure_url });
            }
        );

        result.end(file.buffer);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};