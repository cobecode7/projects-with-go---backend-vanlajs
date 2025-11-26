package config

import (
	"os"

	"github.com/joho/godotenv"
)

// Config func to get env value
func Config(key string) string {
	// load .env file
	errors := godotenv.Load(".env")
	if errors != nil {
		return ""
	}
	return os.Getenv(key)
}