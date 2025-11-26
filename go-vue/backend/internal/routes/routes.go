
package routes

import (
	"vue-blog-backend/internal/handlers"
	"vue-blog-backend/internal/middleware"
	"vue-blog-backend/configs"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func SetupRoutes(config configs.Config) *gin.Engine {
	// Create a new Gin router
	r := gin.Default()

	// Configure CORS
	corsConfig := cors.DefaultConfig()
	corsConfig.AllowOrigins = []string{config.CORSOrigins}
	corsConfig.AllowCredentials = true
	corsConfig.AllowHeaders = []string{"Origin", "Content-Length", "Content-Type", "Authorization"}
	r.Use(cors.New(corsConfig))

	// Create handlers
	userHandler := handlers.NewUserHandler(config)

	// Public routes
	public := r.Group("/api/v1")
	{
		public.POST("/register", userHandler.Register)
		public.POST("/login", userHandler.Login)
	}

	// Protected routes
	protected := r.Group("/api/v1")
	protected.Use(middleware.AuthMiddleware(config))
	{
		// User routes
		protected.GET("/profile", userHandler.GetProfile)
		protected.PUT("/profile", userHandler.UpdateProfile)
		protected.PUT("/change-password", userHandler.ChangePassword)

		// Admin routes
		admin := protected.Group("/admin")
		admin.Use(middleware.AdminMiddleware)
		{
			admin.GET("/users", userHandler.GetAllUsers)
			admin.PUT("/users/:id", userHandler.UpdateUserStatus)
		}
	}

	return r
}
