# Inventory Management API

A secure Inventory Management Backend API built using Node.js, Express.js, MongoDB Atlas and JWT Authentication.

## Features

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- User Profile
- Create Product
- Get All Products
- Get Product By ID
- Update Product
- Delete Product

## Base URL

```text
http://localhost:5000/api
```

## Authentication

Protected routes require JWT Bearer Token.

Example:

```text
Authorization: Bearer <your_token>
```

## API Endpoints

### Register User

POST /api/register

Request Body:

```json
{
  "name": "Saad",
  "email": "saad@gmail.com",
  "password": "123456"
}
```

### Login User

POST /api/login

Request Body:

```json
{
  "email": "saad@gmail.com",
  "password": "123456"
}
```

### Get Profile

GET /api/profile

Authorization Required

### Create Product

POST /api/products

Authorization Required

Request Body:

```json
{
  "productName": "Dell G15",
  "description": "Gaming Laptop",
  "price": 75000,
  "quantity": 5,
  "category": "Electronics",
  "supplier": "Dell India"
}
```

### Get All Products

GET /api/products

Authorization Required

### Get Product By ID

GET /api/products/:id

Authorization Required

### Update Product

PUT /api/products/:id

Authorization Required

### Delete Product

DELETE /api/products/:id

Authorization Required

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication

## Author

Saad Kazi
