const Cart = require('../models/Cart');

const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id });
        if (cart) {
            res.json(cart.cartItems);
        } else { res.json([]); };
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server khi lấy giỏ hàng' });
    }
};

const syncCart = async (req, res) => {
    try {
        const { cartItems } = req.body;
        let cart = await Cart.findOne({ user: req.user._id });
        if (cart) {
            cart.cartItems = cartItems;
        } else {
            cart = await Cart.create({
                user: req.user._id,
                cartItems
            });
        }
        res.json(cart.cartItems);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server khi lưu giỏ hàng' });
    }
};

module.exports = { getCart, syncCart };