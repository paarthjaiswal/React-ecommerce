const { User } = require('../model/User');
const crypto = require('crypto');
const { sanitizeUser } = require('../services/common');
const SECRET_KEY = 'SECRET_KEY';
const jwt = require('jsonwebtoken');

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
        try {
          const user = new User({ ...req.body, password: hashedPassword, salt });
          const doc = await user.save();

          req.login(doc, (err) => {  // this also calls serializer and adds to session
            if (err) {
              res.status(400).json(err);
            } else {
              const userObj = doc.toObject();
              const { password, salt, _id, id, __v, ...safeUserData } = userObj;
              const token = jwt.sign(
                { id: req.userObj.id, role: req.userObj.role },
                SECRET_KEY
              );
              // Send the clean object. (The cookie is already attached automatically!)
              res.status(201).json({
                ...safeUserData,  // Redux uses this
                token: token         // localStorage saves this
              });
            }
          })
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
  console.log("The Session ID is:", req.sessionID);

  console.log("The Locker Contents:", req.session);
  const userObj = req.user.toObject();
  const { password, salt, _id, id, __v, ...safeUserData } = userObj;
  const token = jwt.sign(
    { id: req.user.id, role: req.user.role },
    SECRET_KEY
  );
  res.status(200).json({
    ...safeUserData,  // Redux uses this
    token: token         // localStorage saves this
  });
};
exports.checkUse = async (req, res) => {
  if (req.user) {
    const userObj = req.user.toObject();
    const { password, salt, _id, id, __v, ...safeUserData } = userObj;
    res.status(200).json(safeUserData);
  } else {
    res.status(401).json({ message: "Not logged in" });
  }
};