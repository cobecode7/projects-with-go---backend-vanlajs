package main

import (
	"context"
	"log"

	"gocommerce/backend/database"
	"gocommerce/backend/handlers"
	"gocommerce/backend/middleware"
	"gocommerce/backend/sqlc/models"

	"github.com/gofiber/fiber/v2"
)

func main() {
	if err := database.Connect(); err != nil {
		log.Fatal(err)
	}

	app := fiber.New()

	queries := models.New(database.DB)
	userHandler := handlers.NewUserHandler(queries)
	productHandler := handlers.NewProductHandler(queries)
	cartHandler := handlers.NewCartHandler(queries)
	orderHandler := handlers.NewOrderHandler(queries)

	app.Get("/", func(c *fiber.Ctx) error {
		return c.SendString("Hello, World!")
	})

	app.Get("/debug/users", func(c *fiber.Ctx) error {
		users, err := queries.ListUsers(context.Background())
		if err != nil {
			return c.Status(500).SendString(err.Error())
		}
		return c.JSON(users)
	})

	// Auth routes
	app.Post("/login", userHandler.Login)

	// User routes
	app.Post("/users", userHandler.CreateUser)
	app.Get("/users/:id", middleware.AuthRequired(), userHandler.GetUser)
	app.Get("/users", middleware.AuthRequired(), userHandler.ListUsers)
	app.Put("/users/:id", middleware.AuthRequired(), userHandler.UpdateUser)
	app.Delete("/users/:id", middleware.AuthRequired(), userHandler.DeleteUser)

	// Product routes
	app.Post("/products", middleware.AuthRequired(), productHandler.CreateProduct)
	app.Get("/products/:id", productHandler.GetProduct)
	app.Get("/products", productHandler.ListProducts)
	app.Put("/products/:id", middleware.AuthRequired(), productHandler.UpdateProduct)
	app.Delete("/products/:id", middleware.AuthRequired(), productHandler.DeleteProduct)

	// Cart routes
	app.Post("/cart", middleware.AuthRequired(), cartHandler.AddToCart)
	app.Get("/cart", middleware.AuthRequired(), cartHandler.GetCart)
	app.Put("/cart/:id", middleware.AuthRequired(), cartHandler.UpdateCart)
	app.Delete("/cart/:id", middleware.AuthRequired(), cartHandler.DeleteCart)

	// Order routes
	app.Post("/orders", middleware.AuthRequired(), orderHandler.CreateOrder)
	app.Get("/orders", middleware.AuthRequired(), orderHandler.ListOrders)
	app.Get("/orders/:id", middleware.AuthRequired(), orderHandler.GetOrder)

	log.Fatal(app.Listen(":3000"))
}
