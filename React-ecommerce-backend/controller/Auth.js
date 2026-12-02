const { User } = require('../model/User');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET_KEY || 'SECRET_KEY';

function formatSafeUser(doc) {
  const userObj = doc.toObject();
  const { password, salt, _id, __v, ...safeUserData } = userObj;
  return { ...safeUserData, id: doc._id };
}

exports.createUser = async (req, res) => {
  try {
    const salt = crypto.randomBytes(16);
    crypto.pbkdf2(
      req.body.password,
      salt,
      310000,
      32,
      'sha256',
      async function (err, hashedPassword) {
        if (err) {
          return res.status(400).json(err);
        }
        try {
          const user = new User({ ...req.body, password: hashedPassword, salt });
          const doc = await user.save();
          const token = jwt.sign(
            { id: doc._id.toString(), role: doc.role },
            SECRET_KEY
          );
          res.status(201).json({
            ...formatSafeUser(doc),
            token,
          });
        } catch (dbError) {
          res.status(400).json(dbError);
        }
      }
    );
  } catch (err) {
    res.status(400).json(err);
  }
};

exports.loginUser = async (req, res) => {
  const token = jwt.sign(
    { id: req.user._id.toString(), role: req.user.role },
    SECRET_KEY
  );
  res.status(200).json({
    ...formatSafeUser(req.user),
    token,
  });
};

exports.checkUse = async (req, res) => {
  if (req.user) {
    const user = await User.findById(req.user.id).select('-password -salt');
    if (user) {
      return res.status(200).json(user);
    }
  }
  res.status(401).json({ message: 'Not logged in' });
};