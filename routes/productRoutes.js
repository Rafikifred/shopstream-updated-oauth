const express = require('express');
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require('../controllers/productsController');
const auth = require('../middleware/authMiddleware');

router.get('/', getProducts);                 // GET
router.get('/:id', getProductById);           // GET by ID
router.post('/', auth, createProduct);        // POST
router.put('/:id', auth, updateProduct);      // PUT
router.delete('/:id', auth, deleteProduct);   // DELETE

module.exports = router;
