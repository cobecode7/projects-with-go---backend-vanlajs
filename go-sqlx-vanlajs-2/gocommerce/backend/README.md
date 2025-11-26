# GoCommerce Backend

This is the backend API for the GoCommerce e-commerce application, built with Go and Fiber framework.

## Features

- RESTful API for e-commerce operations
- Product and category management
- User authentication with JWT
- Order management
- SQLite database with migrations

## Getting Started

### Prerequisites

- Go 1.25 or higher
- Make (optional, for using Makefile commands)

### Installation

1. Clone the repository
2. Navigate to the backend directory
3. Install dependencies:

```bash
go mod download
```

### Configuration

The application uses a configuration file located at `internal/config/config.yml`. By default, it uses SQLite database.

### Running the Application

#### Using Makefile

```bash
# Install dependencies
make deps

# Run the application
make run
```

#### Directly with Go

```bash
go run cmd/api/main.go
```

The server will start on `http://localhost:8080`

### API Endpoints

#### Authentication

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - User login

#### Products

- `GET /api/v1/products` - Get all products
- `GET /api/v1/products/:id` - Get a specific product
- `GET /api/v1/products/featured` - Get featured products
- `GET /api/v1/products/category/:categoryId` - Get products by category
- `POST /api/v1/products` - Create a new product (admin)
- `PUT /api/v1/products/:id` - Update a product (admin)
- `DELETE /api/v1/products/:id` - Delete a product (admin)

#### Categories

- `GET /api/v1/categories` - Get all categories
- `GET /api/v1/categories/:id` - Get a specific category
- `POST /api/v1/categories` - Create a new category (admin)
- `PUT /api/v1/categories/:id` - Update a category (admin)
- `DELETE /api/v1/categories/:id` - Delete a category (admin)

#### Orders

- `GET /api/v1/orders` - Get user's orders
- `GET /api/v1/orders/:id` - Get a specific order
- `POST /api/v1/orders` - Create a new order

#### Users

- `GET /api/v1/users/profile` - Get user profile
- `PUT /api/v1/users/profile` - Update user profile

## Project Structure

```
backend/
├── cmd/
│   └── api/            # Application entry point
├── internal/
│   ├── config/         # Configuration
│   ├── handlers/       # HTTP handlers
│   ├── middleware/     # Fiber middleware
│   ├── models/         # Data models
│   ├── repositories/   # Data access layer
│   ├── services/       # Business logic layer
│   ├── utils/          # Utility functions
│   └── validators/     # Input validation
├── migrations/         # Database migration files
├── pkg/                # Public packages
│   ├── auth/           # Authentication utilities
│   ├── cache/          # Cache utilities
│   ├── database/       # Database connection and migrations
│   └── logger/         # Logging utilities
├── tests/              # Test files
└── Makefile            # Build and run commands
```

## Database

The application uses SQLite as the default database. The database file will be created at `./gocommerce.db` when the application first runs.

Database migrations are automatically applied when the application starts. Initial data is also seeded for testing purposes.

## Testing

Run tests with:

```bash
make test
```

Or directly with Go:

```bash
go test ./...
```

## Building

Build the application with:

```bash
make build
```

For production:

```bash
make build-prod
```

The binary will be created in the `bin` directory.
