package utils

import (
	"strconv"
	"github.com/gofiber/fiber/v2"
)

// GetUserIDFromContext extracts user ID from JWT claims in the context
func GetUserIDFromContext(c *fiber.Ctx) (int, error) {
	userIDStr := c.Locals("user_id").(string)
	userID, err := strconv.Atoi(userIDStr)
	if err != nil {
		return 0, err
	}
	return userID, nil
}
