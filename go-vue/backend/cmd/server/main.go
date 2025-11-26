
package main

import (
	"fmt"
	"log"

	"vue-blog-backend/configs"
	"vue-blog-backend/internal/routes"
	"vue-blog-backend/pkg/database"

	"github.com/gin-gonic/gin"
)

func main() {
	// Load configuration
	config := configs.LoadConfig()

	// Initialize database
	database.InitDB(config)

	// Set Gin mode
	gin.SetMode(gin.ReleaseMode)

	// Setup routes
	router := routes.SetupRoutes(config)

	// Start server
	serverAddr := fmt.Sprintf("%s:%s", config.Host, config.Port)
	log.Printf("Server starting on %s", serverAddr)

	if err := router.Run(serverAddr); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
