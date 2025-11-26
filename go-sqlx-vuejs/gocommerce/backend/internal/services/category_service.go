package services

import (
	"gocommerce/internal/models"
	"gocommerce/internal/repositories"
	"github.com/google/uuid"
)

type CategoryService struct {
	repo *repositories.CategoryRepository
}

func NewCategoryService() *CategoryService {
	return &CategoryService{
		repo: &repositories.CategoryRepository{},
	}
}

func (s *CategoryService) CreateCategory(category *models.Category) error {
	category.ID = uuid.New()
	return s.repo.Create(category)
}

func (s *CategoryService) GetCategories() ([]models.Category, error) {
	return s.repo.GetAll()
}

func (s *CategoryService) GetCategory(id uuid.UUID) (*models.Category, error) {
	return s.repo.GetByID(id)
}

func (s *CategoryService) UpdateCategory(category *models.Category) error {
	return s.repo.Update(category)
}

func (s *CategoryService) DeleteCategory(id uuid.UUID) error {
	return s.repo.Delete(id)
}
