package repositories

import (
	"database/sql"
	"fmt"
	"time"
	"gocommerce/internal/models"
	"gocommerce/pkg/database"
	"github.com/jmoiron/sqlx"
	"github.com/google/uuid"
)

type OrderRepository struct {
	db *sqlx.DB
}

func NewOrderRepository() *OrderRepository {
	return &OrderRepository{
		db: database.DB,
	}
}

func (r *OrderRepository) Create(order *models.Order) error {
	query := `
		INSERT INTO orders (user_id, order_number, status, total_amount, shipping_address, 
		billing_address, payment_method, payment_status, notes)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
		RETURNING id, created_at, updated_at`

	err := r.db.QueryRow(
		query,
		order.UserID,
		order.OrderNumber,
		order.Status,
		order.TotalAmount,
		order.ShippingAddress,
		order.BillingAddress,
		order.PaymentMethod,
		order.PaymentStatus,
		order.Notes,
	).Scan(&order.ID, &order.CreatedAt, &order.UpdatedAt)

	return err
}

func (r *OrderRepository) GetByID(id uuid.UUID) (*models.Order, error) {
	query := `
		SELECT id, user_id, order_number, status, total_amount, shipping_address, 
		billing_address, payment_method, payment_status, notes, created_at, updated_at
		FROM orders WHERE id = $1`

	var order models.Order
	err := r.db.Get(&order, query, id)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, fmt.Errorf("order not found")
		}
		return nil, err
	}

	return &order, nil
}

func (r *OrderRepository) GetAll() ([]models.Order, error) {
	query := `
		SELECT id, user_id, order_number, status, total_amount, shipping_address, 
		billing_address, payment_method, payment_status, notes, created_at, updated_at
		FROM orders ORDER BY created_at DESC`

	var orders []models.Order
	err := r.db.Select(&orders, query)
	return orders, err
}

func (r *OrderRepository) GetByUserID(userID uuid.UUID) ([]models.Order, error) {
	query := `
		SELECT id, user_id, order_number, status, total_amount, shipping_address, 
		billing_address, payment_method, payment_status, notes, created_at, updated_at
		FROM orders WHERE user_id = $1 ORDER BY created_at DESC`

	var orders []models.Order
	err := r.db.Select(&orders, query, userID)
	return orders, err
}

func (r *OrderRepository) Update(order *models.Order) error {
	query := `
		UPDATE orders 
		SET user_id = $1, order_number = $2, status = $3, total_amount = $4, 
		shipping_address = $5, billing_address = $6, payment_method = $7, 
		payment_status = $8, notes = $9, updated_at = NOW()
		WHERE id = $10
		RETURNING updated_at`

	err := r.db.QueryRow(
		query,
		order.UserID,
		order.OrderNumber,
		order.Status,
		order.TotalAmount,
		order.ShippingAddress,
		order.BillingAddress,
		order.PaymentMethod,
		order.PaymentStatus,
		order.Notes,
		order.ID,
	).Scan(&order.UpdatedAt)

	return err
}

func (r *OrderRepository) Delete(id uuid.UUID) error {
	query := `DELETE FROM orders WHERE id = $1`
	_, err := r.db.Exec(query, id)
	return err
}

// Order Item methods
func (r *OrderRepository) CreateOrderItem(item *models.OrderItem) error {
	query := `
		INSERT INTO order_items (order_id, product_id, quantity, price, total)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id`

	return r.db.QueryRow(
		query,
		item.OrderID,
		item.ProductID,
		item.Quantity,
		item.Price,
		item.Total,
	).Scan(&item.ID)
}

func (r *OrderRepository) GetOrderItemsByOrderID(orderID uuid.UUID) ([]models.OrderItem, error) {
	query := `
		SELECT id, order_id, product_id, quantity, price, total
		FROM order_items WHERE order_id = $1`

	var items []models.OrderItem
	err := r.db.Select(&items, query, orderID)
	return items, err
}

func (r *OrderRepository) GetOrderWithItems(orderID uuid.UUID) (*models.Order, []models.OrderItem, error) {
	// Get order
	order, err := r.GetByID(orderID)
	if err != nil {
		return nil, nil, err
	}

	// Get order items
	items, err := r.GetOrderItemsByOrderID(orderID)
	if err != nil {
		return nil, nil, err
	}

	return order, items, nil
}

func (r *OrderRepository) UpdateOrderStatus(orderID uuid.UUID, status string) error {
	query := `UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2`
	_, err := r.db.Exec(query, status, orderID)
	return err
}

func (r *OrderRepository) UpdatePaymentStatus(orderID uuid.UUID, paymentStatus string) error {
	query := `UPDATE orders SET payment_status = $1, updated_at = NOW() WHERE id = $2`
	_, err := r.db.Exec(query, paymentStatus, orderID)
	return err
}

// Helper method to generate unique order number
func (r *OrderRepository) GenerateOrderNumber() (string, error) {
	// Get current timestamp in a simple format
	timestamp := time.Now().Format("20060102")

	// Get count of orders for today
	var count int
	err := r.db.Get(&count, "SELECT COUNT(*) FROM orders WHERE DATE(created_at) = CURRENT_DATE")
	if err != nil {
		return "", err
	}

	// Increment count for next order
	count++

	// Format: ORD-YYYYMMDD-NNNN (e.g., ORD-20231108-0001)
	return fmt.Sprintf("ORD-%s-%04d", timestamp, count), nil
}
