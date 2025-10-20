# Express.js Product Management Server

A complete Express.js server with proper file structure, custom middlewares, CRUD operations for products, and file system integration for data persistence.

##  Features

- **Full CRUD Operations** for products (Create, Read, Update, Delete)
- **Custom Middlewares** for request logging and validation
- **File System Integration** for data export
- **Proper Error Handling** with appropriate HTTP status codes
- **Input Validation** for product data
- **Environment Configuration** with dotenv
- **HTTP Request Logging** with Morgan middleware



##  Installation

1. Clone the repository
2. Install dependencies:
   bash
   npm install
  

3. Create a `.env` file with:
   
   PORT=3000
  

##  Usage

### Development Mode

npm run dev


### Production Mode

npm start


The server will start on `http://localhost:3000`

## 📚 API Endpoints

 GET/ | API documentation and available endpoints 
 GET/products | Retrieve all products 
 GET/products/:id Retrieve single product by ID 
 POST/products | Create new product 
 PUT/products/:id | Update existing product 
 DELETE/products/:id | Delete product 
 GET/products/export/json | Export all products to JSON file 

##API Examples

### Get All Products
```bash
GET http://localhost:3000/products
```

### Get Product by ID
```bash
GET http://localhost:3000/products/1
```

### Create New Product
```bash
POST http://localhost:3000/products
Content-Type: application/json

{
  "name": "Monitor",
  "price": 299.99,
  "category": "Electronics",
  "description": "4K Ultra HD Monitor"
}
```

### Update Product
```bash
PUT http://localhost:3000/products/1
Content-Type: application/json

{
  "name": "Updated Laptop",
  "price": 1099.99,
  "category": "Electronics",
  "description": "High-performance laptop for programming - Updated"
}
```

### Delete Product
```bash
DELETE http://localhost:3000/products/1
```

### Export Products to JSON
```bash
GET http://localhost:3000/products/export/json
```

## Middleware

### Application-level Middleware
- **Request Logger**: Logs timestamp, method, and URL for each request
- **Morgan**: HTTP request logging middleware
- **JSON Parser**: Parses JSON request bodies
- **CORS**: Cross-Origin Resource Sharing support

### Route-level Middleware
- **Product Validation**: Checks if product exists before update/delete operations
- **Data Validation**: Validates required fields and data types for POST/PUT requests

##  Dependencies

- **express**: Web framework for Node.js
- **morgan**: HTTP request logger middleware
- **dotenv**: Loads environment variables from .env file

### Dev Dependencies
- **nodemon**: Development server with auto-restart

##  Initial Products

The server starts with the following initial products:

1. **Laptop** - $999.99 (Electronics)
2. **Mouse** - $29.99 (Electronics)  
3. **Keyboard** - $79.99 (Electronics)

##  Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## 📄 License

MIT License
