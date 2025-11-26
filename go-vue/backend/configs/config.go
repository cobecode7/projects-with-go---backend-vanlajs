
package configs

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	Port     string
	Host     string
	DBType   string
	DBName   string
	JWTSecret string
	JWTExpiresIn string
	CORSOrigins string
}

func LoadConfig() Config {
	// Load .env file
	err := godotenv.Load()
	if err != nil {
		log.Println("Warning: Error loading .env file")
	}

	return Config{
		Port:     getEnv("PORT", "8081"),
		Host:     getEnv("HOST", "localhost"),
		DBType:   getEnv("DB_TYPE", "sqlite"),
		DBName:   getEnv("DB_NAME", "./app.db"),
		JWTSecret: getEnv("JWT_SECRET", "your_secret_key_here"),
		JWTExpiresIn: getEnv("JWT_EXPIRES_IN", "24h"),
		CORSOrigins: getEnv("CORS_ORIGINS", "http://localhost:8080"),
	}
}

func getEnv(key, fallback string) string {
	if value, ok := os.LookupEnv(key); ok {
		return value
	}
	return fallback
}
