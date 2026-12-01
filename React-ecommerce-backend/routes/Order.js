const express = require('express');
const { createOrder, fetchOrdersByUser, deleteOrder, updateOrder } = require('../controller/Order');

const router = express.Router();

// Assuming /orders is already added in server.js
router.post('/', createOrder)
      // ✅ Changed this to /own instead of /:id
      .get('/own', fetchOrdersByUser) 
      .delete('/:id', deleteOrder)
      .patch('/:id', updateOrder);

exports.router = router;