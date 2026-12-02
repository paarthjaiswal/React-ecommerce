const express = require('express');
const passport = require('passport');
const { createUser, loginUser, checkUse } = require('../controller/Auth');
const { isAuth } = require('../services/common');

const router = express.Router();
//  /api/auth is already added in base path
router
  .post('/signup', createUser)
  .post('/login', passport.authenticate('local', { session: false }), loginUser)
  .get('/checkuser', isAuth(), checkUse);

exports.router = router;