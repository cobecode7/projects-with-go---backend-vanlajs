package services

import (
	"database/sql"
	"fmt"
	"gocommerce/database"
	"gocommerce/models"

	"github.com/jmoiron/sqlx"
)

type OrderService struct {
	db *sqlx.DB
}

func NewOrderService() *OrderService {
	return &OrderService{
		db: database.GetDB(),
	}
}

// GetOrCreateCart gets the user's cart or creates a new one if it doesn't exist
func (s *OrderService) GetOrCreateCart(userID int) (*models.Cart, error) {
	// Try to get existing cart
	var cart models.Cart
	err := s.db.Get(&cart, "SELECT id, user_id, created_at, updated_at FROM cart WHERE user_id = $1", userID)

	if err != nil {
		if err == sql.ErrNoRows {
			// Create new cart
			query := `
				INSERT INTO cart (user_id)
				VALUES ($1)
				RETURNING id, user_id, created_at, updated_at
			`

			err = s.db.QueryRow(query, userID).Scan(
				&cart.ID,
				&cart.UserID,
				&cart.CreatedAt,
				&cart.UpdatedAt,
			)

			if err != nil {
				return nil, fmt.Errorf("failed to create cart: %w", err)
			}
		} else {
			return nil, fmt.Errorf("failed to get cart: %w", err)
		}
	}

	// Get cart items with product details
	type CartItemWithProduct struct {
		models.CartItem
		models.Product
	}

	var itemsWithProduct []CartItemWithProduct
	err = s.db.Select(&itemsWithProduct, `
		SELECT ci.id, ci.cart_id, ci.product_id, ci.quantity, ci.created_at,
		       p.id as p_id, p.name, p.description, p.price, p.stock_quantity, p.category, p.image_url, p.is_active, p.created_at as p_created_at, p.updated_at as p_updated_at
		FROM cart_items ci
		JOIN products p ON ci.product_id = p.id
		WHERE ci.cart_id = $1
	`, cart.ID)

	if err != nil {
		return nil, fmt.Errorf("failed to get cart items: %w", err)
	}

	// Convert to Cart items with Product details
	cart.Items = make([]models.CartItem, len(itemsWithProduct))
	for i, item := range itemsWithProduct {
		cart.Items[i] = item.CartItem
		cart.Items[i].Product = &item.Product
	}

	return &cart, nil
}

// AddToCart adds a product to the user's cart
func (s *OrderService) AddToCart(userID int, req *models.AddToCartRequest) (*models.Cart, error) {
	// Check if product exists and is active
	var product models.Product
	err := s.db.Get(&product, "SELECT id, name, price, stock_quantity, is_active FROM products WHERE id = $1", req.ProductID)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, fmt.Errorf("product with ID %d not found", req.ProductID)
		}
		return nil, fmt.Errorf("failed to get product: %w", err)
	}

	if !product.IsActive {
		return nil, fmt.Errorf("product with ID %d is not available", req.ProductID)
	}

	if product.StockQuantity < req.Quantity {
		return nil, fmt.Errorf("not enough stock for product with ID %d", req.ProductID)
	}

	// Get or create cart
	cart, err := s.GetOrCreateCart(userID)
	if err != nil {
		return nil, fmt.Errorf("failed to get or create cart: %w", err)
	}

	// Check if item already exists in cart
	var existingItem models.CartItem
	err = s.db.Get(&existingItem, "SELECT id, cart_id, product_id, quantity, created_at FROM cart_items WHERE cart_id = $1 AND product_id = $2", cart.ID, req.ProductID)

	if err != nil {
		if err == sql.ErrNoRows {
			// Add new item to cart
			query := `
				INSERT INTO cart_items (cart_id, product_id, quantity)
				VALUES ($1, $2, $3)
				RETURNING id, cart_id, product_id, quantity, created_at
			`

			err = s.db.QueryRow(query, cart.ID, req.ProductID, req.Quantity).Scan(
				&existingItem.ID,
				&existingItem.CartID,
				&existingItem.ProductID,
				&existingItem.Quantity,
				&existingItem.CreatedAt,
			)

			if err != nil {
				return nil, fmt.Errorf("failed to add item to cart: %w", err)
			}
		} else {
			return nil, fmt.Errorf("failed to check if item exists in cart: %w", err)
		}
	} else {
		// Update existing item quantity
		query := `
			UPDATE cart_items 
			SET quantity = quantity + $1 
			WHERE id = $2
			RETURNING id, cart_id, product_id, quantity, created_at
		`

		err = s.db.QueryRow(query, req.Quantity, existingItem.ID).Scan(
			&existingItem.ID,
			&existingItem.CartID,
			&existingItem.ProductID,
			&existingItem.Quantity,
			&existingItem.CreatedAt,
		)

		if err != nil {
			return nil, fmt.Errorf("failed to update cart item quantity: %w", err)
		}
	}

	// Return updated cart
	return s.GetOrCreateCart(userID)
}

// UpdateCartItem updates the quantity of an item in the cart
func (s *OrderService) UpdateCartItem(userID, itemID int, req *models.UpdateCartItemRequest) (*models.Cart, error) {
	// Get cart
	cart, err := s.GetOrCreateCart(userID)
	if err != nil {
		return nil, fmt.Errorf("failed to get cart: %w", err)
	}

	// Check if item exists in cart
	var cartItem models.CartItem
	err = s.db.Get(&cartItem, "SELECT id, cart_id, product_id, quantity FROM cart_items WHERE id = $1 AND cart_id = $2", itemID, cart.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, fmt.Errorf("cart item with ID %d not found", itemID)
		}
		return nil, fmt.Errorf("failed to get cart item: %w", err)
	}

	// Check if product has enough stock
	var product models.Product
	err = s.db.Get(&product, "SELECT id, stock_quantity FROM products WHERE id = $1", cartItem.ProductID)
	if err != nil {
		return nil, fmt.Errorf("failed to get product: %w", err)
	}

	if product.StockQuantity < req.Quantity {
		return nil, fmt.Errorf("not enough stock for product")
	}

	// Update cart item
	query := `
		UPDATE cart_items 
		SET quantity = $1 
		WHERE id = $2 AND cart_id = $3
	`

	_, err = s.db.Exec(query, req.Quantity, itemID, cart.ID)
	if err != nil {
		return nil, fmt.Errorf("failed to update cart item: %w", err)
	}

	// Return updated cart
	return s.GetOrCreateCart(userID)
}

// RemoveFromCart removes an item from the cart
func (s *OrderService) RemoveFromCart(userID, itemID int) (*models.Cart, error) {
	// Get cart
	cart, err := s.GetOrCreateCart(userID)
	if err != nil {
		return nil, fmt.Errorf("failed to get cart: %w", err)
	}

	// Remove item from cart
	query := "DELETE FROM cart_items WHERE id = $1 AND cart_id = $2"
	result, err := s.db.Exec(query, itemID, cart.ID)
	if err != nil {
		return nil, fmt.Errorf("failed to remove item from cart: %w", err)
	}

	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return nil, fmt.Errorf("failed to get rows affected: %w", err)
	}

	if rowsAffected == 0 {
		return nil, fmt.Errorf("cart item with ID %d not found", itemID)
	}

	// Return updated cart
	return s.GetOrCreateCart(userID)
}

// CreateOrder creates an order from the user's cart
func (s *OrderService) CreateOrder(userID int, req *models.CreateOrderRequest) (*models.Order, error) {
	// Get cart
	cart, err := s.GetOrCreateCart(userID)
	if err != nil {
		return nil, fmt.Errorf("failed to get cart: %w", err)
	}

	if len(cart.Items) == 0 {
		return nil, fmt.Errorf("cart is empty")
	}

	// Check if all products are available and have enough stock
	for _, item := range cart.Items {
		if item.Product == nil || !item.Product.IsActive {
			return nil, fmt.Errorf("product with ID %d is not available", item.ProductID)
		}

		if item.Product.StockQuantity < item.Quantity {
			return nil, fmt.Errorf("not enough stock for product with ID %d", item.ProductID)
		}
	}

	// Start transaction
	tx, err := s.db.Beginx()
	if err != nil {
		return nil, fmt.Errorf("failed to begin transaction: %w", err)
	}

	// Defer rollback in case of error
	defer func() {
		if p := recover(); p != nil {
			tx.Rollback()
			panic(p)
		} else if err != nil {
			tx.Rollback()
		}
	}()

	// Calculate total amount
	var totalAmount float64
	for _, item := range cart.Items {
		totalAmount += item.Product.Price * float64(item.Quantity)
	}

	// Create order
	var order models.Order
	query := `
		INSERT INTO orders (user_id, total_amount, status, shipping_address, payment_method)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, user_id, total_amount, status, shipping_address, payment_method, created_at, updated_at
	`

	err = tx.QueryRow(
		query,
		userID,
		totalAmount,
		"pending",
		req.ShippingAddress,
		req.PaymentMethod,
	).Scan(
		&order.ID,
		&order.UserID,
		&order.TotalAmount,
		&order.Status,
		&order.ShippingAddress,
		&order.PaymentMethod,
		&order.CreatedAt,
		&order.UpdatedAt,
	)

	if err != nil {
		return nil, fmt.Errorf("failed to create order: %w", err)
	}

	// Create order items
	for _, item := range cart.Items {
		query := `
			INSERT INTO order_items (order_id, product_id, quantity, price)
			VALUES ($1, $2, $3, $4)
			RETURNING id, order_id, product_id, quantity, price, created_at
		`

		var orderItem models.OrderItem
		err = tx.QueryRow(
			query,
			order.ID,
			item.ProductID,
			item.Quantity,
			item.Product.Price,
		).Scan(
			&orderItem.ID,
			&orderItem.OrderID,
			&orderItem.ProductID,
			&orderItem.Quantity,
			&orderItem.Price,
			&orderItem.CreatedAt,
		)

		if err != nil {
			return nil, fmt.Errorf("failed to create order item: %w", err)
		}

		order.Items = append(order.Items, orderItem)
	}

	// Update product stock
	for _, item := range cart.Items {
		query := `
			UPDATE products 
			SET stock_quantity = stock_quantity - $1 
			WHERE id = $2
		`

		_, err = tx.Exec(query, item.Quantity, item.ProductID)
		if err != nil {
			return nil, fmt.Errorf("failed to update product stock: %w", err)
		}
	}

	// Clear cart
	query = "DELETE FROM cart_items WHERE cart_id = $1"
	_, err = tx.Exec(query, cart.ID)
	if err != nil {
		return nil, fmt.Errorf("failed to clear cart: %w", err)
	}

	// Commit transaction
	err = tx.Commit()
	if err != nil {
		return nil, fmt.Errorf("failed to commit transaction: %w", err)
	}

	// Get order with product details
	return s.GetOrderById(order.ID)
}

// GetOrderById retrieves an order by ID with all its items and product details
func (s *OrderService) GetOrderById(orderID int) (*models.Order, error) {
	// Get order
	var order models.Order
	err := s.db.Get(&order, "SELECT id, user_id, total_amount, status, shipping_address, payment_method, created_at, updated_at FROM orders WHERE id = $1", orderID)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, fmt.Errorf("order with ID %d not found", orderID)
		}
		return nil, fmt.Errorf("failed to get order: %w", err)
	}

	// Get order items with product details
	type OrderItemWithProduct struct {
		models.OrderItem
		models.Product
	}

	var itemsWithProduct []OrderItemWithProduct
	err = s.db.Select(&itemsWithProduct, `
		SELECT oi.id, oi.order_id, oi.product_id, oi.quantity, oi.price, oi.created_at,
		       p.id as p_id, p.name, p.description, p.price as p_price, p.stock_quantity, p.category, p.image_url, p.is_active, p.created_at as p_created_at, p.updated_at as p_updated_at
		FROM order_items oi
		JOIN products p ON oi.product_id = p.id
		WHERE oi.order_id = $1
	`, orderID)

	if err != nil {
		return nil, fmt.Errorf("failed to get order items: %w", err)
	}

	// Convert to Order items with Product details
	order.Items = make([]models.OrderItem, len(itemsWithProduct))
	for i, item := range itemsWithProduct {
		order.Items[i] = item.OrderItem
		order.Items[i].Product = &item.Product
	}

	return &order, nil
}

// GetOrdersByUserID retrieves all orders for a user
func (s *OrderService) GetOrdersByUserID(userID int, page, limit int) ([]*models.Order, error) {
	offset := (page - 1) * limit

	var orders []*models.Order
	err := s.db.Select(&orders, `
		SELECT id, user_id, total_amount, status, shipping_address, payment_method, created_at, updated_at 
		FROM orders 
		WHERE user_id = $1 
		ORDER BY created_at DESC 
		LIMIT $2 OFFSET $3
	`, userID, limit, offset)

	if err != nil {
		return nil, fmt.Errorf("failed to get orders: %w", err)
	}

	// Get order items for each order
	for _, order := range orders {
		type OrderItemWithProduct struct {
			models.OrderItem
			models.Product
		}

		var itemsWithProduct []OrderItemWithProduct
		err = s.db.Select(&itemsWithProduct, `
			SELECT oi.id, oi.order_id, oi.product_id, oi.quantity, oi.price, oi.created_at,
			       p.id as p_id, p.name, p.description, p.price as p_price, p.stock_quantity, p.category, p.image_url, p.is_active, p.created_at as p_created_at, p.updated_at as p_updated_at
			FROM order_items oi
			JOIN products p ON oi.product_id = p.id
			WHERE oi.order_id = $1
		`, order.ID)

		if err != nil {
			return nil, fmt.Errorf("failed to get order items: %w", err)
		}

		// Convert to Order items with Product details
		order.Items = make([]models.OrderItem, len(itemsWithProduct))
		for i, item := range itemsWithProduct {
			order.Items[i] = item.OrderItem
			order.Items[i].Product = &item.Product
		}
	}

	return orders, nil
}

// UpdateOrderStatus updates the status of an order
func (s *OrderService) UpdateOrderStatus(orderID int, status string) (*models.Order, error) {
	query := `
		UPDATE orders 
		SET status = $1, updated_at = CURRENT_TIMESTAMP 
		WHERE id = $2
		RETURNING id, user_id, total_amount, status, shipping_address, payment_method, created_at, updated_at
	`

	var order models.Order
	err := s.db.QueryRow(query, status, orderID).Scan(
		&order.ID,
		&order.UserID,
		&order.TotalAmount,
		&order.Status,
		&order.ShippingAddress,
		&order.PaymentMethod,
		&order.CreatedAt,
		&order.UpdatedAt,
	)

	if err != nil {
		if err == sql.ErrNoRows {
			return nil, fmt.Errorf("order with ID %d not found", orderID)
		}
		return nil, fmt.Errorf("failed to update order status: %w", err)
	}

	// Get order with product details
	return s.GetOrderById(order.ID)
}
