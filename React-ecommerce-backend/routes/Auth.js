const express = require('express');
const passport = require('passport');
const { createUser, loginUser ,checkUse} = require('../controller/Auth');

const router = express.Router();
//  /auth is already added in base path
router.post('/signup', createUser).post('/login',passport.authenticate('local'), loginUser).get('/checkuser', checkUse);

exports.router = router;