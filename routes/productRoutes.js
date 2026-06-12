const express = require('express');
const router = express.Router();
const { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct } = require('../controller/productController');
const protect = require('../middleware/authMiddleware');

// Route to create a product (Protected)
// POST /api/products
router.post('/products', protect, createProduct);

// Route to get all products (Protected)
// GET /api/products
router.get('/products', protect, getAllProducts);

// Route to get a single product by ID (Protected)
// GET /api/products/:id
router.get('/products/:id', protect, getProductById);

// Route to update a product by ID (Protected)
// PUT /api/products/:id
router.put('/products/:id', protect, updateProduct);

// Route to delete a product by ID (Protected)
// DELETE /api/products/:id
router.delete('/products/:id', protect, deleteProduct);

module.exports = router;
