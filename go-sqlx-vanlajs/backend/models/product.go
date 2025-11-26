package models

import (
	"time"
)

type Product struct {
	ID            int       `json:"id" db:"id"`
	Name          string    `json:"name" db:"name"`
	Description   string    `json:"description" db:"description"`
	Price         float64   `json:"price" db:"price"`
	StockQuantity int       `json:"stock_quantity" db:"stock_quantity"`
	Category      string    `json:"category" db:"category"`
	ImageURL      string    `json:"image_url" db:"image_url"`
	IsActive      bool      `json:"is_active" db:"is_active"`
	CreatedAt     time.Time `json:"created_at" db:"created_at"`
	UpdatedAt     time.Time `json:"updated_at" db:"updated_at"`
}

type CreateProductRequest struct {
	Name          string  `json:"name" validate:"required,min=1,max=100"`
	Description   string  `json:"description" validate:"omitempty,max=1000"`
	Price         float64 `json:"price" validate:"required,gt=0"`
	StockQuantity int     `json:"stock_quantity" validate:"required,gte=0"`
	Category      string  `json:"category" validate:"omitempty,max=50"`
	ImageURL      string  `json:"image_url" validate:"omitempty,url,max=255"`
	IsActive      bool    `json:"is_active"`
}

type UpdateProductRequest struct {
	Name          string  `json:"name" validate:"omitempty,min=1,max=100"`
	Description   string  `json:"description" validate:"omitempty,max=1000"`
	Price         float64 `json:"price" validate:"omitempty,gt=0"`
	StockQuantity int     `json:"stock_quantity" validate:"omitempty,gte=0"`
	Category      string  `json:"category" validate:"omitempty,max=50"`
	ImageURL      string  `json:"image_url" validate:"omitempty,url,max=255"`
	IsActive      *bool   `json:"is_active"`
}
