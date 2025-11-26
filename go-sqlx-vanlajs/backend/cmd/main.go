package main

import (
	"log"
	"os"
	"time"

	"gocommerce/config"
	"gocommerce/database"
	"gocommerce/handlers"
	"gocommerce/middleware"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/gofiber/fiber/v2/middleware/recover"
	_ "github.com/mattn/go-sqlite3"
	"github.com/go-redis/redis/v8"
	"github.com/jmoiron/sqlx"
)

func main() {
	// Load environment variables
	if err := config.LoadEnv(); err != nil {
		log.Fatal("Error loading .env file")
	}

	// Initialize database
	db, err := database.InitDB()
	if err != nil {
		log.Fatal("Error initializing database")
	}
	defer db.Close()

	// Initialize Redis
	rdb := database.InitRedis()

	// Start server
	startServer(db, rdb)
}

// startServer starts the Fiber server
func startServer(db *sqlx.DB, rdb *redis.Client) {
	app := fiber.New(fiber.Config{
		ErrorHandler: func(c *fiber.Ctx, err error) error {
			code := fiber.StatusInternalServerError
			if e, ok := err.(*fiber.Error); ok {
				code = e.Code
			}
			return c.Status(code).JSON(fiber.Map{
				"error": err.Error(),
			})
		},
	})

	// Middleware
	app.Use(recover.New())
	app.Use(logger.New())
	app.Use(cors.New(cors.Config{
		AllowOrigins: "*",
		AllowMethods: "GET,POST,PUT,DELETE,OPTIONS",
		AllowHeaders: "Origin,Content-Type,Accept,Authorization",
	}))

	// Setup routes
	setupRoutes(app)

	// Start server
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	log.Printf("Server starting on port %s", port)
	if err := app.Listen(":" + port); err != nil {
		log.Fatal(err)
	}
}

// setupRoutes defines all the routes
func setupRoutes(app *fiber.App) {
	// Health check endpoint
	app.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"status": "ok",
			"time":   time.Now(),
		})
	})

	// Initialize handlers
	userHandler := handlers.NewUserHandler()
	productHandler := handlers.NewProductHandler()
	orderHandler := handlers.NewOrderHandler()

	// API routes
	api := app.Group("/api")

	// Auth routes (no authentication required)
	auth := api.Group("/auth")
	auth.Post("/register", userHandler.Register)
	auth.Post("/login", userHandler.Login)

	// User routes (authentication required)
	users := api.Group("/users")
	users.Use(middleware.AuthMiddleware()) // Apply auth middleware
	users.Get("/profile", userHandler.GetProfile)

	// Product routes (no authentication required for GET, authentication required for POST/PUT/DELETE)
	products := api.Group("/products")
	products.Get("/", productHandler.GetProducts)
	products.Get("/:id", productHandler.GetProduct)
	products.Post("/", middleware.AuthMiddleware(), productHandler.CreateProduct)
	products.Put("/:id", middleware.AuthMiddleware(), productHandler.UpdateProduct)
	products.Delete("/:id", middleware.AuthMiddleware(), productHandler.DeleteProduct)

	// Cart routes (authentication required)
	cart := api.Group("/cart")
	cart.Use(middleware.AuthMiddleware()) // Apply auth middleware
	cart.Get("/", orderHandler.GetCart)
	cart.Post("/", orderHandler.AddToCart)
	cart.Put("/:id", orderHandler.UpdateCartItem)
	cart.Delete("/:id", orderHandler.RemoveFromCart)

	// Order routes (authentication required)
	orders := api.Group("/orders")
	orders.Use(middleware.AuthMiddleware()) // Apply auth middleware
	orders.Get("/", orderHandler.GetOrders)
	orders.Get("/:id", orderHandler.GetOrder)
	orders.Post("/", orderHandler.CreateOrder)
}
