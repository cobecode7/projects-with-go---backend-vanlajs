package handlers

import (
	"context"

	"gocommerce/backend/sqlc/models"

	"github.com/gofiber/fiber/v2"
)

// ProductHandler is the handler for product related endpoints
type ProductHandler struct {
	Queries *models.Queries
}

// NewProductHandler creates a new ProductHandler
func NewProductHandler(queries *models.Queries) *ProductHandler {
	return &ProductHandler{Queries: queries}
}

// CreateProduct creates a new product
func (h *ProductHandler) CreateProduct(c *fiber.Ctx) error {
	params := new(models.CreateProductParams)
	if err := c.BodyParser(params); err != nil {
		return c.Status(400).SendString(err.Error())
	}

	product, err := h.Queries.CreateProduct(context.Background(), *params)
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(product)
}

// GetProduct gets a product by id
func (h *ProductHandler) GetProduct(c *fiber.Ctx) error {
	id, err := c.ParamsInt("id")
	if err != nil {
		return c.Status(400).SendString(err.Error())
	}

	product, err := h.Queries.GetProduct(context.Background(), int32(id))
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(product)
}

// ListProducts lists all products
func (h *ProductHandler) ListProducts(c *fiber.Ctx) error {
	products, err := h.Queries.ListProducts(context.Background())
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(products)
}

// UpdateProduct updates a product by id
func (h *ProductHandler) UpdateProduct(c *fiber.Ctx) error {
	id, err := c.ParamsInt("id")
	if err != nil {
		return c.Status(400).SendString(err.Error())
	}

	params := new(models.UpdateProductParams)
	if err := c.BodyParser(params); err != nil {
		return c.Status(400).SendString(err.Error())
	}

	params.ID = int32(id)

	product, err := h.Queries.UpdateProduct(context.Background(), *params)
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(product)
}

// DeleteProduct deletes a product by id
func (h *ProductHandler) DeleteProduct(c *fiber.Ctx) error {
	id, err := c.ParamsInt("id")
	if err != nil {
		return c.Status(400).SendString(err.Error())
	}

	err = h.Queries.DeleteProduct(context.Background(), int32(id))
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.SendStatus(204)
}
