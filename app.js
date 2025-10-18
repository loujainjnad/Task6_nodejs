// Main Express application setup
require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const path = require('path');

// Import configurations and middlewares
const config = require('./src/config/serverConfig');
const { requestLogger } = require('./src/middlewares/app.middleware');

// Import routes
const productRoutes = require('./src/routes/product.routes');

// Create Express app
const app = express();

// Middleware setup
app.use(express.json()); 
app.use(morgan(config.morgan.format)); 
app.use(requestLogger); 

// CORS middleware 
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', config.cors.origin);
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

// Routes
app.use('/products', productRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Express.js Product Management Server',
        version: '1.0.0',
        endpoints: {
            'GET /products': 'Retrieve all products',
            'GET /products/:id': 'Retrieve single product by ID',
            'POST /products': 'Create new product',
            'PUT /products/:id': 'Update existing product',
            'DELETE /products/:id': 'Delete product',
            'GET /products/export/json': 'Export all products to JSON file'
        }
    });
});

// 404
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
        message: `Cannot ${req.method} ${req.originalUrl}`
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// Start server
const PORT = config.port;
app.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
    console.log(` Environment: ${config.environment}`);
    console.log(` Access the API at: http://localhost:${PORT}`);
    console.log(` API Documentation: http://localhost:${PORT}/`);
});

module.exports = app;
