const { Cart } = require('../model/Cart');

exports.fetchCartByUser = async (req, res) => {
  const id = req.user.id; 

  try {
    const cartItems = await Cart.find({ userId: id }).populate('product');
    res.status(200).json(cartItems);
  } catch (err) {
    res.status(400).json(err);
  }
}; 

exports.addToCart = async (req, res) => {
  const cart = new Cart({ ...req.body, userId: req.user.id });
  try {
    const doc = await cart.save();
    const result = await doc.populate('product');
    res.status(201).json(result);
  } catch (err) {
    console.log(err);
    res.status(400).json(err);
  }
}

exports.deleteFromCart = async (req, res) => {
    const { id } = req.params;
    try {
    const doc = await Cart.findByIdAndDelete(id);
    res.status(200).json(doc);
  } catch (err) {
    res.status(400).json(err);
  }
};

exports.updateCart = async (req, res) => {
  const { id } = req.params;
  try {
    const cart = await Cart.findByIdAndUpdate(id, req.body, {
      new: true,
    }).populate('product');
    res.status(200).json(cart);
  } catch (err) {
    res.status(400).json(err);
  }
};

exports.clearCartByUser = async (req, res) => {
  // We will pass the userId in the URL parameters (e.g., /cart/clear/12345)
const id = req.user.id; 
  try {
    // Note: Make sure to use 'user: userId' so it matches your schema
    const result = await Cart.deleteMany({ userId : id });
    res.status(200).json({ 
      message: 'Cart completely cleared', 
      deletedCount: result.deletedCount 
    });
  } catch (err) {
    res.status(400).json(err);
  }
};