const Product = require('../models/product');
const FileUtils = require('../utils/fileUtils');

// Product controller using OOP
class ProductController {
    // GET /products 
    static getAllProducts(req, res) {
        try {
            const products = Product.getAll();
            res.status(200).json({
                success: true,
                count: products.length,
                data: products
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: error.message
            });
        }
    }

    // GET /products/:id
    static getProductById(req, res) {
        try {
            const product = req.product; //validated by middleware
            res.status(200).json({
                success: true,
                data: product
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: error.message
            });
        }
    }

    // POST /products
    static createProduct(req, res) {
        try {
            const productData = req.body;
            const newProduct = Product.create(productData);
            
            res.status(201).json({
                success: true,
                message: 'Product created successfully',
                data: newProduct
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: error.message
            });
        }
    }

    // PUT /products/:id
    static updateProduct(req, res) {
        try {
            const productId = req.params.id;
            const updateData = req.body;
            
            const updatedProduct = Product.updateById(productId, updateData);
            
            res.status(200).json({
                success: true,
                message: 'Product updated successfully',
                data: updatedProduct
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: error.message
            });
        }
    }

    // DELETE /products/:id
    static deleteProduct(req, res) {
        try {
            const productId = req.params.id;
            const deletedProduct = Product.deleteById(productId);
            
            res.status(200).json({
                success: true,
                message: 'Product deleted successfully',
                data: deletedProduct
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: error.message
            });
        }
    }

    // GET /products/export/json
    static exportProductsToJson(req, res) {
        try {
            const products = Product.getAllForExport();
            const filename = 'products.json';
            
            // Write products to JSON file
            FileUtils.writeJsonFile(filename, products);
            
            res.status(200).json({
                success: true,
                message: 'Products exported successfully',
                filename: filename,
                downloadUrl: `/products/export/json`,
                count: products.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Export failed',
                message: error.message
            });
        }
    }
}

module.exports = ProductController;