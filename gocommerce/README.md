# GoCommerce: Professional E-commerce Platform

A modern e-commerce platform built with Go, Fiber, and PostgreSQL.

## Features

- User authentication with JWT
- Product management
- Shopping cart
- Order management
- RESTful API

## Tech Stack

- Backend: Go + Fiber
- Database: PostgreSQL + SQLC
- Authentication: JWT
- Environment Management: .env

## Getting Started

### Prerequisites

- Go >= 1.21
- PostgreSQL
- SQLC

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   make install
   ```
3. Copy `.env.example` to `.env` and modify the values
4. Set up the database:
   ```bash
   make migrate
   ```
5. Generate SQLC code:
   ```bash
   make sqlc
   ```
6. Run the application:
   ```bash
   make run
   ```

## API Endpoints

### Authentication
- `POST /login` - User login

### Users
- `POST /users` - Create a new user
- `GET /users/:id` - Get user by ID (requires auth)
- `GET /users` - List all users (requires auth)
- `PUT /users/:id` - Update user (requires auth)
- `DELETE /users/:id` - Delete user (requires auth)

### Products
- `POST /products` - Create a new product (requires auth)
- `GET /products/:id` - Get product by ID
- `GET /products` - List all products
- `PUT /products/:id` - Update product (requires auth)
- `DELETE /products/:id` - Delete product (requires auth)

### Cart
- `POST /cart` - Add item to cart (requires auth)
- `GET /cart` - Get user's cart (requires auth)
- `PUT /cart/:id` - Update cart item quantity (requires auth)
- `DELETE /cart/:id` - Remove item from cart (requires auth)

### Orders
- `POST /orders` - Create a new order (requires auth)
- `GET /orders` - List user's orders (requires auth)
- `GET /orders/:id` - Get order by ID (requires auth)

## License

This project is licensed under the MIT License.
