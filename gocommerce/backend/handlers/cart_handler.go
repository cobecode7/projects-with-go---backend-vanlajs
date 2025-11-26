package handlers

import (
	"context"

	"gocommerce/backend/sqlc/models"

	"github.com/gofiber/fiber/v2"
)

// CartHandler is the handler for cart related endpoints
type CartHandler struct {
	Queries *models.Queries
}

// NewCartHandler creates a new CartHandler
func NewCartHandler(queries *models.Queries) *CartHandler {
	return &CartHandler{Queries: queries}
}

// AddToCart adds a product to the cart
func (h *CartHandler) AddToCart(c *fiber.Ctx) error {
	params := new(models.CreateCartParams)
	if err := c.BodyParser(params); err != nil {
		return c.Status(400).SendString(err.Error())
	}

	// Get user_id from locals
	userID := c.Locals("user_id").(int32)
	params.UserID = userID

	cart, err := h.Queries.CreateCart(context.Background(), *params)
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(cart)
}

// GetCart gets the user's cart
func (h *CartHandler) GetCart(c *fiber.Ctx) error {
	// Get user_id from locals
	userID := c.Locals("user_id").(int32)

	cart, err := h.Queries.GetCartByUserID(context.Background(), userID)
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(cart)
}

// UpdateCart updates the quantity of a product in the cart
func (h *CartHandler) UpdateCart(c *fiber.Ctx) error {
	id, err := c.ParamsInt("id")
	if err != nil {
		return c.Status(400).SendString(err.Error())
	}

	params := new(models.UpdateCartParams)
	if err := c.BodyParser(params); err != nil {
		return c.Status(400).SendString(err.Error())
	}

	params.ID = int32(id)

	cart, err := h.Queries.UpdateCart(context.Background(), *params)
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(cart)
}

// DeleteCart deletes a product from the cart
func (h *CartHandler) DeleteCart(c *fiber.Ctx) error {
	id, err := c.ParamsInt("id")
	if err != nil {
		return c.Status(400).SendString(err.Error())
	}

	err = h.Queries.DeleteCart(context.Background(), int32(id))
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.SendStatus(204)
}
