const Product = require('../models/product');

//  Product validation
const validateProductExists = (req, res, next) => {
    const productId = req.params.id;
    const product = Product.getById(productId);
    
    if (!product) {
        return res.status(404).json({
            error: 'Product not found',
            message: `Product with ID ${productId} does not exist`
        });
    }
    
    req.product = product;
    next();
};

// Middleware to validate product data for POST/PUT requests
const validateProductData = (req, res, next) => {
    const { name, price, category, description } = req.body;
    
    if (!name || !price || !category || !description) {
        return res.status(400).json({
            error: 'Validation failed',
            message: 'All fields (name, price, category, description) are required'
        });
    }
    
    if (typeof price !== 'number' || price <= 0) {
        return res.status(400).json({
            error: 'Validation failed',
            message: 'Price must be a positive number'
        });
    }
    
    next();
};

module.exports = {
    validateProductExists,
    validateProductData
};