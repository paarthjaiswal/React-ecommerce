
const { User } = require('../model/User');

exports.fetchUserById = async (req, res) => {
  const id = req.user.id;
  try {
    const user = await User.findById(id).select('-password -salt');
    res.status(200).json(user);
  } catch (err) {
    res.status(400).json(err);
  }
};

exports.updateUser = async (req, res) => {
  const id = req.user.id;
  try {
    const { password, salt, ...safeUpdate } = req.body;
    const user = await User.findByIdAndUpdate(id, safeUpdate, { new: true }).select('-password -salt');
    res.status(200).json(user);
  } catch (err) {
    res.status(400).json(err);
  }
};