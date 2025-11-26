package cmd

import (
	"fmt"
	"log"
	"time"

	"gocommerce/config"
	"gocommerce/handlers"
	"gocommerce/middleware"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/gofiber/fiber/v2/middleware/recover"
	"github.com/jmoiron/sqlx"
	_ "github.com/lib/pq"
	"github.com/go-redis/redis/v8"
	"context"
)

var (
	App    *fiber.App
	DB     *sqlx.DB
	Redis  *redis.Client
	Config *config.Config
)

// StartServer initializes and starts the server
func StartServer() error {
	// Load configuration
	cfg, err := config.LoadConfig()
	if err != nil {
		return fmt.Errorf("failed to load config: %w", err)
	}
	Config = cfg

	// Initialize database
	db, err := initDB(cfg)
	if err != nil {
		return fmt.Errorf("failed to initialize database: %w", err)
	}
	DB = db

	// Initialize Redis
	redisClient := initRedis(cfg)
	Redis = redisClient

	// Initialize Fiber app
	app := initFiber()
	App = app

	// Setup routes
	setupRoutes(app)

	// Start server
	listenAddr := fmt.Sprintf(":%s", cfg.Server.Port)
	log.Printf("Server starting on %s", listenAddr)
	return app.Listen(listenAddr)
}

// initDB initializes the database connection
func initDB(cfg *config.Config) (*sqlx.DB, error) {
	connStr := fmt.Sprintf("host=%s port=%d user=%s password=%s dbname=%s sslmode=%s",
		cfg.Database.Host,
		cfg.Database.Port,
		cfg.Database.User,
		cfg.Database.Password,
		cfg.Database.DBName,
		cfg.Database.SSLMode,
	)

	db, err := sqlx.Connect("postgres", connStr)
	if err != nil {
		return nil, fmt.Errorf("failed to connect to database: %w", err)
	}

	// Configure connection pool
	db.SetMaxOpenConns(25)
	db.SetMaxIdleConns(25)
	db.SetConnMaxLifetime(5 * time.Minute)

	// Test the connection
	if err := db.Ping(); err != nil {
		return nil, fmt.Errorf("failed to ping database: %w", err)
	}

	log.Println("Database connection established")
	return db, nil
}

// initRedis initializes the Redis connection
func initRedis(cfg *config.Config) *redis.Client {
	rdb := redis.NewClient(&redis.Options{
		Addr:     fmt.Sprintf("%s:%s", cfg.Redis.Host, cfg.Redis.Port),
		Password: cfg.Redis.Password,
		DB:       cfg.Redis.DB,
	})

	// Test the connection
	ctx := context.Background()
	_, err := rdb.Ping(ctx).Result()
	if err != nil {
		log.Printf("Failed to connect to Redis: %v", err)
	} else {
		log.Println("Redis connection established")
	}

	return rdb
}

// initFiber initializes the Fiber app
func initFiber() *fiber.App {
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
		AllowHeaders: "Origin, Content-Type, Accept, Authorization",
	}))

	return app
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
	products.Get("/categories/list", productHandler.GetCategories)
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
