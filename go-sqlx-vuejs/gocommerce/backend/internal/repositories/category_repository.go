package repositories

import (
	"gocommerce/internal/models"
	"gocommerce/pkg/database"
	"github.com/google/uuid"
)

type CategoryRepository struct{}

func (r *CategoryRepository) Create(category *models.Category) error {
	query := `INSERT INTO categories (id, name, slug, description, parent_id, is_active)
			  VALUES ($1, $2, $3, $4, $5, $6)`
	_, err := database.DB.Exec(query, category.ID, category.Name, category.Slug, category.Description, category.ParentID, category.IsActive)
	return err
}

func (r *CategoryRepository) GetAll() ([]models.Category, error) {
	var categories []models.Category
	query := "SELECT * FROM categories"
	err := database.DB.Select(&categories, query)
	return categories, err
}

func (r *CategoryRepository) GetByID(id uuid.UUID) (*models.Category, error) {
	var category models.Category
	query := "SELECT * FROM categories WHERE id = $1"
	err := database.DB.Get(&category, query, id)
	return &category, err
}

func (r *CategoryRepository) Update(category *models.Category) error {
	query := `UPDATE categories SET name = $2, slug = $3, description = $4, parent_id = $5, is_active = $6
			  WHERE id = $1`
	_, err := database.DB.Exec(query, category.ID, category.Name, category.Slug, category.Description, category.ParentID, category.IsActive)
	return err
}

func (r *CategoryRepository) Delete(id uuid.UUID) error {
	query := "DELETE FROM categories WHERE id = $1"
	_, err := database.DB.Exec(query, id)
	return err
}
