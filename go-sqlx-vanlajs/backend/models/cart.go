package models

import "time"

// Cart represents a shopping cart
type Cart struct {
	ID        int         `json:"id"`
	UserID    int         `json:"user_id"`
	Items     []CartItem  `json:"items"`
	CreatedAt time.Time   `json:"created_at"`
	UpdatedAt time.Time   `json:"updated_at"`
}

// CartItem represents an item in a shopping cart
type CartItem struct {
	ID        int       `json:"id"`
	CartID    int       `json:"cart_id"`
	ProductID int       `json:"product_id"`
	Quantity  int       `json:"quantity"`
	Product   *Product  `json:"product,omitempty"`
	CreatedAt time.Time `json:"created_at"`
}

// AddToCartRequest represents a request to add an item to the cart
type AddToCartRequest struct {
	ProductID int `json:"product_id"`
	Quantity  int `json:"quantity"`
}

// UpdateCartItemRequest represents a request to update a cart item
type UpdateCartItemRequest struct {
	Quantity int `json:"quantity"`
}
