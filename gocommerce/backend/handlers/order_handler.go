package handlers

import (
	"context"

	"gocommerce/backend/sqlc/models"

	"github.com/gofiber/fiber/v2"
)

// OrderHandler is the handler for order related endpoints
type OrderHandler struct {
	Queries *models.Queries
}

// NewOrderHandler creates a new OrderHandler
func NewOrderHandler(queries *models.Queries) *OrderHandler {
	return &OrderHandler{Queries: queries}
}

// CreateOrder creates a new order
func (h *OrderHandler) CreateOrder(c *fiber.Ctx) error {
	// Get user_id from locals
	userID := c.Locals("user_id").(int32)

	// Get cart items
	cartItems, err := h.Queries.GetCartByUserID(context.Background(), userID)
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	// Calculate total
	var total int32
	for _, item := range cartItems {
		product, err := h.Queries.GetProduct(context.Background(), item.ProductID)
		if err != nil {
			return c.Status(500).SendString(err.Error())
		}
		total += product.Price * item.Quantity
	}

	// Create order
	order, err := h.Queries.CreateOrder(context.Background(), models.CreateOrderParams{
		UserID: userID,
		Total:  total,
		Status: "pending",
	})
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	// Create order items
	for _, item := range cartItems {
		product, err := h.Queries.GetProduct(context.Background(), item.ProductID)
		if err != nil {
			return c.Status(500).SendString(err.Error())
		}
		_, err = h.Queries.CreateOrderItem(context.Background(), models.CreateOrderItemParams{
			OrderID:  order.ID,
			ProductID: item.ProductID,
			Quantity:  item.Quantity,
			Price:     product.Price,
		})
		if err != nil {
			return c.Status(500).SendString(err.Error())
		}
	}

	// Clear cart
	for _, item := range cartItems {
		err := h.Queries.DeleteCart(context.Background(), item.ID)
		if err != nil {
			return c.Status(500).SendString(err.Error())
		}
	}

	return c.JSON(order)
}

// GetOrder gets an order by id
func (h *OrderHandler) GetOrder(c *fiber.Ctx) error {
	id, err := c.ParamsInt("id")
	if err != nil {
		return c.Status(400).SendString(err.Error())
	}

	order, err := h.Queries.GetOrderByID(context.Background(), int32(id))
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(order)
}

// ListOrders lists all orders for a user
func (h *OrderHandler) ListOrders(c *fiber.Ctx) error {
	// Get user_id from locals
	userID := c.Locals("user_id").(int32)

	orders, err := h.Queries.ListOrdersByUserID(context.Background(), userID)
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(orders)
}
