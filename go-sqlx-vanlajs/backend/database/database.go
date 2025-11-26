package database

import (
	"fmt"
	"log"
	"os"

	_ "github.com/mattn/go-sqlite3"
	"github.com/go-redis/redis/v8"
	"context"
	"github.com/jmoiron/sqlx"
)

var DB *sqlx.DB
var RDB *redis.Client

// InitDB initializes the database connection
func InitDB() (*sqlx.DB, error) {
	// Create database directory if it doesn't exist
	if _, err := os.Stat("data"); os.IsNotExist(err) {
		os.Mkdir("data", 0755)
	}

	// Get database name from environment variables or use default
	dbName := os.Getenv("DB_NAME")
	if dbName == "" {
		dbName = "gocommerce.db"
	}

	// Build connection string
	dbPath := fmt.Sprintf("data/%s", dbName)

	// Open database connection
	db, err := sqlx.Open("sqlite3", dbPath)
	if err != nil {
		return nil, fmt.Errorf("failed to connect to database: %v", err)
	}

	// Check if connection is alive
	if err = db.Ping(); err != nil {
		return nil, fmt.Errorf("failed to ping database: %v", err)
	}

	// Set global DB variable
	DB = db

	log.Println("Database connection established")
	return db, nil
}

// InitRedis initializes the Redis connection
func InitRedis() *redis.Client {
	// Get Redis connection details from environment variables
	redisHost := os.Getenv("REDIS_HOST")
	redisPort := os.Getenv("REDIS_PORT")
	redisPassword := os.Getenv("REDIS_PASSWORD")

	// Build Redis address
	redisAddr := fmt.Sprintf("%s:%s", redisHost, redisPort)

	// Create Redis client
	rdb := redis.NewClient(&redis.Options{
		Addr:     redisAddr,
		Password: redisPassword,
		DB:       0,
	})

	// Set global RDB variable
	RDB = rdb

	// Test connection
	ctx := context.Background()
	_, err := rdb.Ping(ctx).Result()
	if err != nil {
		log.Printf("Failed to connect to Redis: %v", err)
	} else {
		log.Println("Redis connection established")
	}

	return rdb
}

// GetDB returns the global database instance
func GetDB() *sqlx.DB {
	return DB
}

// GetRedis returns the global Redis instance
func GetRedis() *redis.Client {
	return RDB
}
