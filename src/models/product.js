let products = [
    {
        id: 1,
        name: "Laptop",
        price: 999.99,
        category: "Electronics",
        description: "High-performance laptop for programming"
    },
    {
        id: 2, 
        name: "Mouse",
        price: 29.99,
        category: "Electronics",
        description: "Wireless computer mouse"
    },
    {
        id: 3,
        name: "Keyboard",
        price: 79.99,
        category: "Electronics", 
        description: "Mechanical gaming keyboard"
    }
];

let nextId = 4; // Next available ID for new products

class Product {
    // Get all products
    static getAll() {
        return products;
    }

    // Get product by ID
    static getById(id) {
        return products.find(product => product.id === parseInt(id));
    }

    // Create new product
    static create(productData) {
        const newProduct = {
            id: nextId++,
            ...productData
        };
        products.push(newProduct);
        return newProduct;
    }

    // Update product by ID
    static updateById(id, updateData) {
        const index = products.findIndex(product => product.id === parseInt(id));
        if (index !== -1) {
            products[index] = { ...products[index], ...updateData };
            return products[index];
        }
        return null;
    }

    // Delete product by ID
    static deleteById(id) {
        const index = products.findIndex(product => product.id === parseInt(id));
        if (index !== -1) {
            return products.splice(index, 1)[0];
        }
        return null;
    }

    // Get all products for export
    static getAllForExport() {
        return products;
    }
}

module.exports = Product;