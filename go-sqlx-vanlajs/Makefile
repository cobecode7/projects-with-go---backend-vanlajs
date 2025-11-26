# GoCommerce Makefile

.PHONY: help build run clean deps migrate test

# Default target
help:
	@echo "Available commands:"
	@echo "  build     - Build the application"
	@echo "  run       - Run the application"
	@echo "  clean     - Clean build artifacts"
	@echo "  deps      - Download dependencies"
	@echo "  migrate   - Run database migrations"
	@echo "  test      - Run tests"

# Build the application
build:
	@echo "Building the application..."
	cd backend && go build -o bin/gocommerce ./cmd/main.go

# Run the application
run:
	@echo "Running the application..."
	cd backend && go run ./cmd/main.go

# Clean build artifacts
clean:
	@echo "Cleaning build artifacts..."
	cd backend && rm -rf bin/

# Download dependencies
deps:
	@echo "Downloading dependencies..."
	cd backend && go mod download
	cd backend && go mod tidy

# Run database migrations
migrate:
	@echo "Running database migrations..."
	psql -h $(DB_HOST) -p $(DB_PORT) -U $(DB_USER) -d $(DB_NAME) -f backend/migrations/schema.sql

# Run tests
test:
	@echo "Running tests..."
	cd backend && go test -v ./...
