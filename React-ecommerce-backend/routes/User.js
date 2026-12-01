const express = require('express');
const { fetchUserById, updateUser ,creatUser} = require('../controller/User');

const router = express.Router();
//  /users is already added in base path
router.get('/own', fetchUserById)
      .patch('/own', updateUser)

exports.router = router;