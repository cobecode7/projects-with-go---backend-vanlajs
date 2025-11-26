package main

import (
	"gocommerce/internal/handlers"
	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/logger"
)

func setupRoutes(app *fiber.App) {
	app.Get("/", func(c *fiber.Ctx) error {
		return c.SendString("Hello, World!")
	})

	api := app.Group("/api")
	v1 := api.Group("/v1")

	// Auth routes (no authentication required)
	handlers.NewAuthHandler(v1.Group("/auth"))

	// Protected routes
	handlers.NewUserHandler(v1.Group("/users"))
	handlers.NewCategoryHandler(v1.Group("/categories"))
	handlers.NewProductHandler(v1.Group("/products"))
	handlers.NewOrderHandler(v1.Group("/orders"))
}

func NewServer() *fiber.App {
	app := fiber.New()
	app.Use(logger.New())
	setupRoutes(app)
	return app
}
