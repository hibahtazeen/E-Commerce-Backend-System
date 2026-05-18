# E-Commerce Backend System

## Features
- User Authentication (JWT)
- Product Management (CRUD)
- Order Processing System
- MySQL Database Integration
- RESTful API using Node.js & Express

## Tech Stack
- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication

## Setup Instructions

1. Install dependencies:
npm install

2. Create .env file:
DB_NAME=ecommerce_backend
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
JWT_SECRET=your_secret

3. Run server:
npm start or nodemon server.js

## API Routes

### Auth
POST /auth/register
POST /auth/login

### Products
GET /products
POST /products
PUT /products/:id
DELETE /products/:id

### Orders
POST /orders
GET /orders
