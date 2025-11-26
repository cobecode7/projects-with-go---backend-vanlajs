.PHONY: run build clean test

# Run the application
run:
	go run cmd/api/main.go

# Build the application
build:
	go build -o bin/gocommerce cmd/api/main.go

# Clean build artifacts
clean:
	rm -rf bin/

# Run tests
test:
	go test ./...

# Install dependencies
deps:
	go mod download
	go mod tidy

# Build for production
build-prod:
	CGO_ENABLED=0 go build -ldflags="-w -s" -o bin/gocommerce cmd/api/main.go
