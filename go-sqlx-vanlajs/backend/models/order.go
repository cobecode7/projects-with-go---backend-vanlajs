package models

import (
	"time"
)

type Order struct {
	ID             int       `json:"id" db:"id"`
	UserID         int       `json:"user_id" db:"user_id"`
	TotalAmount    float64   `json:"total_amount" db:"total_amount"`
	Status         string    `json:"status" db:"status"`
	ShippingAddress string   `json:"shipping_address" db:"shipping_address"`
	PaymentMethod  string    `json:"payment_method" db:"payment_method"`
	CreatedAt      time.Time `json:"created_at" db:"created_at"`
	UpdatedAt      time.Time `json:"updated_at" db:"updated_at"`
	Items          []OrderItem `json:"items,omitempty"`
}

type OrderItem struct {
	ID        int     `json:"id" db:"id"`
	OrderID   int     `json:"order_id" db:"order_id"`
	ProductID int     `json:"product_id" db:"product_id"`
	Quantity  int     `json:"quantity" db:"quantity"`
	Price     float64 `json:"price" db:"price"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
	Product   *Product `json:"product,omitempty"`
}

type CreateOrderRequest struct {
	ShippingAddress string `json:"shipping_address" validate:"required,max=500"`
	PaymentMethod  string `json:"payment_method" validate:"required,max=50"`
}
