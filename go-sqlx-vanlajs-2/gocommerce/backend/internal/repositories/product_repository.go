package repositories

import (
	"database/sql"
	"fmt"
	"gocommerce/internal/models"
	"gocommerce/pkg/database"
	"github.com/jmoiron/sqlx"
	"github.com/google/uuid"
)

type ProductRepository struct {
	db *sqlx.DB
}

func NewProductRepository() *ProductRepository {
	return &ProductRepository{
		db: database.DB,
	}
}

func (r *ProductRepository) Create(product *models.Product) error {
	query := `
		INSERT INTO products (name, slug, description, price, compare_price, cost_price, 
		sku, barcode, quantity, category_id, is_active, is_featured, needs_shipping, weight)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
		RETURNING id, created_at, updated_at`

	err := r.db.QueryRow(
		query,
		product.Name,
		product.Slug,
		product.Description,
		product.Price,
		product.ComparePrice,
		product.CostPrice,
		product.SKU,
		product.Barcode,
		product.Quantity,
		product.CategoryID,
		product.IsActive,
		product.IsFeatured,
		product.NeedsShipping,
		product.Weight,
	).Scan(&product.ID, &product.CreatedAt, &product.UpdatedAt)

	return err
}

func (r *ProductRepository) GetByID(id uuid.UUID) (*models.Product, error) {
	query := `
		SELECT id, name, slug, description, price, compare_price, cost_price, 
		sku, barcode, quantity, category_id, is_active, is_featured, needs_shipping, 
		weight, created_at, updated_at
		FROM products WHERE id = $1`

	var product models.Product
	err := r.db.Get(&product, query, id)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, fmt.Errorf("product not found")
		}
		return nil, err
	}

	return &product, nil
}

func (r *ProductRepository) GetAll() ([]models.Product, error) {
	query := `
		SELECT id, name, slug, description, price, compare_price, cost_price, 
		sku, barcode, quantity, category_id, is_active, is_featured, needs_shipping, 
		weight, created_at, updated_at
		FROM products WHERE is_active = true ORDER BY created_at DESC`

	var products []models.Product
	err := r.db.Select(&products, query)
	return products, err
}

func (r *ProductRepository) Update(product *models.Product) error {
	query := `
		UPDATE products 
		SET name = $1, slug = $2, description = $3, price = $4, compare_price = $5, 
		cost_price = $6, sku = $7, barcode = $8, quantity = $9, category_id = $10, 
		is_active = $11, is_featured = $12, needs_shipping = $13, weight = $14, 
		updated_at = NOW()
		WHERE id = $15
		RETURNING updated_at`

	err := r.db.QueryRow(
		query,
		product.Name,
		product.Slug,
		product.Description,
		product.Price,
		product.ComparePrice,
		product.CostPrice,
		product.SKU,
		product.Barcode,
		product.Quantity,
		product.CategoryID,
		product.IsActive,
		product.IsFeatured,
		product.NeedsShipping,
		product.Weight,
		product.ID,
	).Scan(&product.UpdatedAt)

	return err
}

func (r *ProductRepository) Delete(id uuid.UUID) error {
	query := `DELETE FROM products WHERE id = $1`
	_, err := r.db.Exec(query, id)
	return err
}

func (r *ProductRepository) GetByCategory(categoryID uuid.UUID) ([]models.Product, error) {
	query := `
		SELECT id, name, slug, description, price, compare_price, cost_price, 
		sku, barcode, quantity, category_id, is_active, is_featured, needs_shipping, 
		weight, created_at, updated_at
		FROM products WHERE category_id = $1 AND is_active = true ORDER BY created_at DESC`

	var products []models.Product
	err := r.db.Select(&products, query, categoryID)
	return products, err
}

func (r *ProductRepository) GetFeatured() ([]models.Product, error) {
	query := `
		SELECT id, name, slug, description, price, compare_price, cost_price, 
		sku, barcode, quantity, category_id, is_active, is_featured, needs_shipping, 
		weight, created_at, updated_at
		FROM products WHERE is_featured = true AND is_active = true ORDER BY created_at DESC`

	var products []models.Product
	err := r.db.Select(&products, query)
	return products, err
}
