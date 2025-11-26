package main

import (
	"log"

	"gocommerce/pkg/database"
)

func main() {
	// Connect to the database
	if _, err := database.Connect(); err != nil {
		log.Fatalf("failed to connect to database: %v", err)
	}

	// Run database migrations
	if err := database.Migrate(); err != nil {
		log.Fatalf("failed to run database migrations: %v", err)
	}

	// Seed the database with initial data
	if err := database.SeedData(); err != nil {
		log.Fatalf("failed to seed database: %v", err)
	}

	app := NewServer()

	log.Fatal(app.Listen(":8080"))
}
