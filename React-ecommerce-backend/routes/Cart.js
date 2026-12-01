const express = require('express');
const { addToCart, fetchCartByUser, deleteFromCart, updateCart,clearCartByUser } = require('../controller/Cart');

const router = express.Router();
//  /products is already added in base path
router.post('/', addToCart)
      .get('/usercart', fetchCartByUser)
      // ✅ MOVED UP: Express checks for the exact word 'clear' first
      .delete('/clear', clearCartByUser) 
      // ⬇️ Then, if it's not 'clear', it assumes it's an item ID
      .delete('/:id', deleteFromCart)    
      .patch('/:id', updateCart);

exports.router = router;