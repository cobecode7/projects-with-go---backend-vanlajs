package models

import (
	"encoding/json"
	"time"
	"github.com/google/uuid"
	"github.com/shopspring/decimal"
)

type Order struct {
	ID              uuid.UUID       `db:"id"`
	UserID          *uuid.UUID      `db:"user_id"`
	OrderNumber     string          `db:"order_number"`
	Status          string          `db:"status"`
	TotalAmount     decimal.Decimal `db:"total_amount"`
	ShippingAddress json.RawMessage `db:"shipping_address"`
	BillingAddress  json.RawMessage `db:"billing_address"`
	PaymentMethod   *string         `db:"payment_method"`
	PaymentStatus   string          `db:"payment_status"`
	Notes           *string         `db:"notes"`
	CreatedAt       time.Time       `db:"created_at"`
	UpdatedAt       time.Time       `db:"updated_at"`
}

type OrderItem struct {
	ID        uuid.UUID       `db:"id"`
	OrderID   uuid.UUID       `db:"order_id"`
	ProductID uuid.UUID       `db:"product_id"`
	Quantity  int             `db:"quantity"`
	Price     decimal.Decimal `db:"price"`
	Total     decimal.Decimal `db:"total"`
}
