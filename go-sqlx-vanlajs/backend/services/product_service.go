package services

import (
	"database/sql"
	"fmt"
	"gocommerce/database"
	"gocommerce/models"
	"strings"

	"github.com/jmoiron/sqlx"
)

type ProductService struct {
	db *sqlx.DB
}

func NewProductService() *ProductService {
	return &ProductService{
		db: database.GetDB(),
	}
}

// CreateProduct creates a new product
func (s *ProductService) CreateProduct(req *models.CreateProductRequest) (*models.Product, error) {
	query := `
		INSERT INTO products (name, description, price, stock_quantity, category, image_url, is_active)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
		RETURNING id, name, description, price, stock_quantity, category, image_url, is_active, created_at, updated_at
	`

	var product models.Product
	err := s.db.QueryRow(
		query,
		req.Name,
		req.Description,
		req.Price,
		req.StockQuantity,
		req.Category,
		req.ImageURL,
		req.IsActive,
	).Scan(
		&product.ID,
		&product.Name,
		&product.Description,
		&product.Price,
		&product.StockQuantity,
		&product.Category,
		&product.ImageURL,
		&product.IsActive,
		&product.CreatedAt,
		&product.UpdatedAt,
	)

	if err != nil {
		return nil, fmt.Errorf("failed to create product: %w", err)
	}

	return &product, nil
}

// GetProductByID retrieves a product by ID
func (s *ProductService) GetProductByID(id int) (*models.Product, error) {
	var product models.Product
	err := s.db.Get(&product, "SELECT id, name, description, price, stock_quantity, category, image_url, is_active, created_at, updated_at FROM products WHERE id = $1", id)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, fmt.Errorf("product with ID %d not found", id)
		}
		return nil, fmt.Errorf("failed to get product: %w", err)
	}
	return &product, nil
}

// GetProducts retrieves a list of products with optional filtering and sorting
func (s *ProductService) GetProducts(category string, activeOnly bool, page, limit int, sortBy string, search string) ([]*models.Product, error) {
	offset := (page - 1) * limit

	var args []interface{}
	var conditions []string

	// Build WHERE clause
	if category != "" {
		conditions = append(conditions, "category = $1")
		args = append(args, category)
	}

	if activeOnly {
		argIndex := len(conditions) + 1
		conditions = append(conditions, fmt.Sprintf("is_active = $%d", argIndex))
		args = append(args, true)
	}

	if search != "" {
		argIndex := len(conditions) + 1
		conditions = append(conditions, fmt.Sprintf("(name ILIKE $%d OR description ILIKE $%d)", argIndex, argIndex+1))
		args = append(args, "%"+search+"%", "%"+search+"%")
	}

	whereClause := ""
	if len(conditions) > 0 {
		whereClause = "WHERE " + strings.Join(conditions, " AND ")
	}

	// Default sort order
	orderClause := "ORDER BY created_at DESC"

	// Build ORDER BY clause based on sortBy parameter
	switch sortBy {
	case "oldest":
		orderClause = "ORDER BY created_at ASC"
	case "price-low":
		orderClause = "ORDER BY price ASC"
	case "price-high":
		orderClause = "ORDER BY price DESC"
	case "newest":
		fallthrough
	default:
		orderClause = "ORDER BY created_at DESC"
	}

	// Add pagination args
	args = append(args, limit, offset)

	query := fmt.Sprintf(`
		SELECT id, name, description, price, stock_quantity, category, image_url, is_active, created_at, updated_at
		FROM products
		%s
		%s
		LIMIT $%d OFFSET $%d
	`, whereClause, orderClause, len(args)-1, len(args))

	var products []*models.Product
	err := s.db.Select(&products, query, args...)
	if err != nil {
		return nil, fmt.Errorf("failed to get products: %w", err)
	}

	return products, nil
}

// UpdateProduct updates an existing product
func (s *ProductService) UpdateProduct(id int, req *models.UpdateProductRequest) (*models.Product, error) {
	// Check if product exists
	product, err := s.GetProductByID(id)
	if err != nil {
		return nil, err
	}

	// Build SET clause dynamically
	var setParts []string
	var args []interface{}
	argIndex := 1

	if req.Name != "" {
		setParts = append(setParts, fmt.Sprintf("name = $%d", argIndex))
		args = append(args, req.Name)
		argIndex++
		product.Name = req.Name
	}

	if req.Description != "" {
		setParts = append(setParts, fmt.Sprintf("description = $%d", argIndex))
		args = append(args, req.Description)
		argIndex++
		product.Description = req.Description
	}

	if req.Price > 0 {
		setParts = append(setParts, fmt.Sprintf("price = $%d", argIndex))
		args = append(args, req.Price)
		argIndex++
		product.Price = req.Price
	}

	if req.StockQuantity >= 0 {
		setParts = append(setParts, fmt.Sprintf("stock_quantity = $%d", argIndex))
		args = append(args, req.StockQuantity)
		argIndex++
		product.StockQuantity = req.StockQuantity
	}

	if req.Category != "" {
		setParts = append(setParts, fmt.Sprintf("category = $%d", argIndex))
		args = append(args, req.Category)
		argIndex++
		product.Category = req.Category
	}

	if req.ImageURL != "" {
		setParts = append(setParts, fmt.Sprintf("image_url = $%d", argIndex))
		args = append(args, req.ImageURL)
		argIndex++
		product.ImageURL = req.ImageURL
	}

	if req.IsActive != nil {
		setParts = append(setParts, fmt.Sprintf("is_active = $%d", argIndex))
		args = append(args, *req.IsActive)
		argIndex++
		product.IsActive = *req.IsActive
	}

	if len(setParts) == 0 {
		return product, nil // No fields to update
	}

	// Add ID as last argument
	args = append(args, id)

	query := fmt.Sprintf(`
		UPDATE products
		SET %s, updated_at = CURRENT_TIMESTAMP
		WHERE id = $%d
		RETURNING id, name, description, price, stock_quantity, category, image_url, is_active, created_at, updated_at
	`, strings.Join(setParts, ", "), argIndex)

	err = s.db.QueryRow(query, args...).Scan(
		&product.ID,
		&product.Name,
		&product.Description,
		&product.Price,
		&product.StockQuantity,
		&product.Category,
		&product.ImageURL,
		&product.IsActive,
		&product.CreatedAt,
		&product.UpdatedAt,
	)

	if err != nil {
		return nil, fmt.Errorf("failed to update product: %w", err)
	}

	return product, nil
}

// DeleteProduct soft deletes a product (sets is_active to false)
func (s *ProductService) DeleteProduct(id int) error {
	query := "UPDATE products SET is_active = false, updated_at = CURRENT_TIMESTAMP WHERE id = $1"
	result, err := s.db.Exec(query, id)
	if err != nil {
		return fmt.Errorf("failed to delete product: %w", err)
	}

	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return fmt.Errorf("failed to get rows affected: %w", err)
	}

	if rowsAffected == 0 {
		return fmt.Errorf("product with ID %d not found", id)
	}

	return nil
}

// GetProductCategories returns a list of all unique product categories
func (s *ProductService) GetProductCategories() ([]string, error) {
	var categories []string
	err := s.db.Select(&categories, "SELECT DISTINCT category FROM products WHERE category != '' ORDER BY category")
	if err != nil {
		return nil, fmt.Errorf("failed to get product categories: %w", err)
	}
	return categories, nil
}
