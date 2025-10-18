const express = require('express');
const ProductController = require('../controllers/product.controller');
const { validateProductExists, validateProductData } = require('../middlewares/route.middleware');

const router = express.Router();

//GET /products - Retrieve all products
router.get('/', ProductController.getAllProducts);

//GET /products/export/json - Export all products to JSON file
router.get('/export/json', ProductController.exportProductsToJson);

//GET /products/:id - Retrieve single product by ID
router.get('/:id', validateProductExists, ProductController.getProductById);

//POST /products - Create new product
router.post('/', validateProductData, ProductController.createProduct);

//PUT /products/:id - Update existing product
router.put('/:id', validateProductExists, validateProductData, ProductController.updateProduct);

//DELETE /products/:id - Delete product
router.delete('/:id', validateProductExists, ProductController.deleteProduct);

module.exports = router;