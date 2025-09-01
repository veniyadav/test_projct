const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res) => {
  try {
    const { items } = req.body; // items: [{ product: id, quantity }]
    if (!items || !items.length) return res.status(400).json({ message: 'No items' });

    let total = 0;
    const itemDetails = await Promise.all(items.map(async it => {
      const p = await Product.findById(it.product);
      if (!p) throw new Error('Product not found: ' + it.product);
      const price = p.price * (it.quantity || 1);
      total += price;
      return { product: p._id, quantity: it.quantity || 1, price: p.price };
    }));

    const order = new Order({ user: req.user ? req.user._id : null, items: itemDetails, total, status: 'completed' });
    await order.save();
    res.json({ message: 'Order created', order });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.listOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').populate('items.product', 'title price');
  res.json(orders);
};