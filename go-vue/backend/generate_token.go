
package main

import (
	"fmt"
	"vue-blog-backend/internal/auth"
)

func main() {
	token, err := auth.GenerateJWT(1, "ahmed@example.com", "admin", "your_secret_key_here", "24h")
	if err != nil {
		fmt.Printf("Error: %v\n", err)
	} else {
		fmt.Println(token)
	}
}
