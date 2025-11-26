package models

import (
	"time"
	"github.com/google/uuid"
	"github.com/shopspring/decimal"
)

type Product struct {
	ID            uuid.UUID       `db:"id"`
	Name          string          `db:"name"`
	Slug          string          `db:"slug"`
	Description   *string         `db:"description"`
	Price         decimal.Decimal `db:"price"`
	ComparePrice  *decimal.Decimal `db:"compare_price"`
	CostPrice     *decimal.Decimal `db:"cost_price"`
	SKU           *string         `db:"sku"`
	Barcode       *string         `db:"barcode"`
	Quantity      int             `db:"quantity"`
	CategoryID    *uuid.UUID      `db:"category_id"`
	IsActive      bool            `db:"is_active"`
	IsFeatured    bool            `db:"is_featured"`
	NeedsShipping bool            `db:"needs_shipping"`
	Weight        *decimal.Decimal `db:"weight"`
	CreatedAt     time.Time       `db:"created_at"`
	UpdatedAt     time.Time       `db:"updated_at"`
}
