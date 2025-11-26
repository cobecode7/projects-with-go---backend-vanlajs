package repositories

import (
	"database/sql"
	"fmt"
	"gocommerce/internal/models"
	"gocommerce/pkg/database"
	"github.com/jmoiron/sqlx"
	"github.com/google/uuid"
)

type UserRepository struct {
	db *sqlx.DB
}

func NewUserRepository() *UserRepository {
	return &UserRepository{
		db: database.DB,
	}
}

func (r *UserRepository) Create(user *models.User) error {
	query := `
		INSERT INTO users (email, password_hash, first_name, last_name, phone, is_active, is_admin)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
		RETURNING id, created_at, updated_at`

	err := r.db.QueryRow(
		query,
		user.Email,
		user.PasswordHash,
		user.FirstName,
		user.LastName,
		user.Phone,
		user.IsActive,
		user.IsAdmin,
	).Scan(&user.ID, &user.CreatedAt, &user.UpdatedAt)

	return err
}

func (r *UserRepository) GetByID(id uuid.UUID) (*models.User, error) {
	query := `
		SELECT id, email, password_hash, first_name, last_name, phone, 
		is_active, is_admin, created_at, updated_at
		FROM users WHERE id = $1`

	var user models.User
	err := r.db.Get(&user, query, id)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, fmt.Errorf("user not found")
		}
		return nil, err
	}

	return &user, nil
}

func (r *UserRepository) GetAll() ([]models.User, error) {
	query := `
		SELECT id, email, password_hash, first_name, last_name, phone, 
		is_active, is_admin, created_at, updated_at
		FROM users ORDER BY created_at DESC`

	var users []models.User
	err := r.db.Select(&users, query)
	return users, err
}

func (r *UserRepository) Update(user *models.User) error {
	query := `
		UPDATE users 
		SET email = $1, password_hash = $2, first_name = $3, last_name = $4, 
		phone = $5, is_active = $6, is_admin = $7, updated_at = NOW()
		WHERE id = $8
		RETURNING updated_at`

	err := r.db.QueryRow(
		query,
		user.Email,
		user.PasswordHash,
		user.FirstName,
		user.LastName,
		user.Phone,
		user.IsActive,
		user.IsAdmin,
		user.ID,
	).Scan(&user.UpdatedAt)

	return err
}

func (r *UserRepository) Delete(id uuid.UUID) error {
	query := `DELETE FROM users WHERE id = $1`
	_, err := r.db.Exec(query, id)
	return err
}

func (r *UserRepository) GetByEmail(email string) (*models.User, error) {
	query := `
		SELECT id, email, password_hash, first_name, last_name, phone, 
		is_active, is_admin, created_at, updated_at
		FROM users WHERE email = $1`

	var user models.User
	err := r.db.Get(&user, query, email)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, fmt.Errorf("user not found")
		}
		return nil, err
	}

	return &user, nil
}
