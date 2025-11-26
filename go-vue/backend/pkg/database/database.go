
package database

import (
	"fmt"
	"log"

	"vue-blog-backend/internal/models"
	"vue-blog-backend/configs"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

var DB *gorm.DB

func InitDB(config configs.Config) {
	var err error

	// For simplicity, we're using SQLite for this example
	// In production, you might want to use PostgreSQL or MySQL
	dsn := config.DBName
	DB, err = gorm.Open(sqlite.Open(dsn), &gorm.Config{})

	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	fmt.Println("Database connected successfully")

	// Auto migrate the schema
	err = DB.AutoMigrate(&models.User{})
	if err != nil {
		log.Fatal("Failed to migrate database schema:", err)
	}

	fmt.Println("Database migration completed")
}

// GetDB returns a reference to the database connection
func GetDB() *gorm.DB {
	return DB
}
