package services

import (
	"fmt"
	"gocommerce/internal/models"
	"gocommerce/internal/repositories"
	"github.com/google/uuid"
	"strings"
)

type ProductService struct {
	repo *repositories.ProductRepository
}

func NewProductService() *ProductService {
	return &ProductService{
		repo: repositories.NewProductRepository(),
	}
}

func (s *ProductService) CreateProduct(product *models.Product) error {
	// Generate slug from name if not provided
	if product.Slug == "" {
		product.Slug = generateSlug(product.Name)
	}

	// Validate slug uniqueness
	if err := s.validateSlugUniqueness(product.Slug, uuid.Nil); err != nil {
		return err
	}

	product.ID = uuid.New()
	return s.repo.Create(product)
}

func (s *ProductService) GetProducts() ([]models.Product, error) {
	return s.repo.GetAll()
}

func (s *ProductService) GetProduct(id uuid.UUID) (*models.Product, error) {
	return s.repo.GetByID(id)
}

func (s *ProductService) GetProductsByCategory(categoryID uuid.UUID) ([]models.Product, error) {
	return s.repo.GetByCategory(categoryID)
}

func (s *ProductService) GetFeaturedProducts() ([]models.Product, error) {
	return s.repo.GetFeatured()
}

func (s *ProductService) UpdateProduct(product *models.Product) error {
	// Generate slug from name if not provided
	if product.Slug == "" {
		product.Slug = generateSlug(product.Name)
	}

	// Validate slug uniqueness
	if err := s.validateSlugUniqueness(product.Slug, product.ID); err != nil {
		return err
	}

	return s.repo.Update(product)
}

func (s *ProductService) DeleteProduct(id uuid.UUID) error {
	return s.repo.Delete(id)
}

// Helper function to generate slug from name
func generateSlug(name string) string {
	// Convert to lowercase and replace spaces with hyphens
	slug := strings.ToLower(name)
	slug = strings.ReplaceAll(slug, " ", "-")

	// Remove special characters
	slug = strings.Map(func(r rune) rune {
		if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' {
			return r
		}
		return -1
	}, slug)

	// Remove consecutive hyphens
	for strings.Contains(slug, "--") {
		slug = strings.ReplaceAll(slug, "--", "-")
	}

	// Remove leading/trailing hyphens
	slug = strings.Trim(slug, "-")

	return slug
}

// Validate slug uniqueness
func (s *ProductService) validateSlugUniqueness(slug string, excludeID uuid.UUID) error {
	products, err := s.repo.GetAll()
	if err != nil {
		return err
	}

	for _, product := range products {
		if product.Slug == slug && product.ID != excludeID {
			return fmt.Errorf("slug '%s' already exists", slug)
		}
	}

	return nil
}
