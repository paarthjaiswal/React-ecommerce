const { Order } = require("../model/Order");

exports.fetchOrdersByUser = async (req, res) => {
  // ✅ Get the ID directly from the token!
  const userId = req.user.id; 
  try {
    // Make sure to query by 'user' since that matches your Schema
    const orders = await Order.find({ user: userId });
    res.status(200).json(orders);
  } catch (err) {
    res.status(400).json(err);
  }
};
  
exports.createOrder = async (req, res) => {
  // ✅ SECURITY FIX: Force the user ID from the token into the order payload
  const order = new Order({ ...req.body, user: req.user.id });
  try {
    const doc = await order.save();
    res.status(201).json(doc);
  } catch (err) {
    res.status(400).json(err);
  }
};
  
exports.deleteOrder = async (req, res) => {
  const { id } = req.params;
  try {
    const order = await Order.findByIdAndDelete(id);
    res.status(200).json(order);
  } catch (err) {
    res.status(400).json(err);
  }
};
  
exports.updateOrder = async (req, res) => {
  const { id } = req.params;
  try {
    const order = await Order.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json(order);
  } catch (err) {
    res.status(400).json(err);
  }
};