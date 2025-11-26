package database

import (
	"fmt"
	"log"
	"time"

	"github.com/google/uuid"
	"github.com/shopspring/decimal"
)

// SeedData adds initial data to the database
func SeedData() error {
	log.Println("Seeding database...")

	// Add categories
	categories := []struct {
		ID   uuid.UUID
		Name string
		Slug string
	}{
		{uuid.New(), "Electronics", "electronics"},
		{uuid.New(), "Clothing", "clothing"},
		{uuid.New(), "Books", "books"},
		{uuid.New(), "Home & Garden", "home-garden"},
	}

	for _, cat := range categories {
		query := `INSERT OR IGNORE INTO categories (id, name, slug, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`
		_, err := DB.Exec(query, cat.ID, cat.Name, cat.Slug, time.Now(), time.Now())
		if err != nil {
			return fmt.Errorf("failed to seed category %s: %w", cat.Name, err)
		}
	}

	// Add products
	products := []struct {
		ID          uuid.UUID
		Name        string
		Slug        string
		Description string
		Price       decimal.Decimal
		SKU         string
		Quantity    int
		CategoryID  uuid.UUID
		IsActive    bool
		IsFeatured  bool
	}{
		{
			ID:          uuid.New(),
			Name:        "Laptop Pro 15",
			Slug:        "laptop-pro-15",
			Description: "High-performance laptop with 16GB RAM and 512GB SSD",
			Price:       decimal.NewFromFloat(1299.99),
			SKU:         "LP-15-001",
			Quantity:    10,
			CategoryID:  categories[0].ID, // Electronics
			IsActive:    true,
			IsFeatured:  true,
		},
		{
			ID:          uuid.New(),
			Name:        "Wireless Headphones",
			Slug:        "wireless-headphones",
			Description: "Noise-cancelling wireless headphones with 20-hour battery life",
			Price:       decimal.NewFromFloat(199.99),
			SKU:         "WH-001",
			Quantity:    15,
			CategoryID:  categories[0].ID, // Electronics
			IsActive:    true,
			IsFeatured:  false,
		},
		{
			ID:          uuid.New(),
			Name:        "Cotton T-Shirt",
			Slug:        "cotton-t-shirt",
			Description: "Comfortable 100% cotton t-shirt available in multiple colors",
			Price:       decimal.NewFromFloat(24.99),
			SKU:         "TS-001",
			Quantity:    50,
			CategoryID:  categories[1].ID, // Clothing
			IsActive:    true,
			IsFeatured:  false,
		},
		{
			ID:          uuid.New(),
			Name:        "Programming Book",
			Slug:        "programming-book",
			Description: "Learn programming from scratch with this comprehensive guide",
			Price:       decimal.NewFromFloat(39.99),
			SKU:         "PB-001",
			Quantity:    25,
			CategoryID:  categories[2].ID, // Books
			IsActive:    true,
			IsFeatured:  true,
		},
		{
			ID:          uuid.New(),
			Name:        "Garden Tool Set",
			Slug:        "garden-tool-set",
			Description: "Complete set of essential gardening tools",
			Price:       decimal.NewFromFloat(79.99),
			SKU:         "GTS-001",
			Quantity:    8,
			CategoryID:  categories[3].ID, // Home & Garden
			IsActive:    true,
			IsFeatured:  false,
		},
	}

	for _, prod := range products {
		query := `INSERT OR IGNORE INTO products 
			(id, name, slug, description, price, sku, quantity, category_id, is_active, is_featured, created_at, updated_at) 
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
		_, err := DB.Exec(query,
			prod.ID, prod.Name, prod.Slug, prod.Description, prod.Price,
			prod.SKU, prod.Quantity, prod.CategoryID, prod.IsActive, prod.IsFeatured,
			time.Now(), time.Now())
		if err != nil {
			return fmt.Errorf("failed to seed product %s: %w", prod.Name, err)
		}
	}

	log.Println("Database seeding completed successfully")
	return nil
}
