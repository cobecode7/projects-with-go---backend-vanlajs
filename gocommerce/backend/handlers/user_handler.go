package handlers

import (
	"context"
	"time"

	"gocommerce/backend/config"
	"gocommerce/backend/sqlc/models"

	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

// UserHandler is the handler for user related endpoints
type UserHandler struct {
	Queries *models.Queries
}

// NewUserHandler creates a new UserHandler
func NewUserHandler(queries *models.Queries) *UserHandler {
	return &UserHandler{Queries: queries}
}

// CreateUser creates a new user
func (h *UserHandler) CreateUser(c *fiber.Ctx) error {
	params := new(struct {
		Username string `json:"username"`
		Email    string `json:"email"`
		Password string `json:"password"`
	})
	if err := c.BodyParser(params); err != nil {
		return c.Status(400).SendString(err.Error())
	}

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(params.Password), bcrypt.DefaultCost)
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	createUserParams := models.CreateUserParams{
		Username:     params.Username,
		Email:        params.Email,
		PasswordHash: string(hashedPassword),
	}

	user, err := h.Queries.CreateUser(context.Background(), createUserParams)
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(user)
}

// GetUser gets a user by id
func (h *UserHandler) GetUser(c *fiber.Ctx) error {
	id, err := c.ParamsInt("id")
	if err != nil {
		return c.Status(400).SendString(err.Error())
	}

	user, err := h.Queries.GetUser(context.Background(), int32(id))
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(user)
}

// ListUsers lists all users
func (h *UserHandler) ListUsers(c *fiber.Ctx) error {
	users, err := h.Queries.ListUsers(context.Background())
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(users)
}

// UpdateUser updates a user by id
func (h *UserHandler) UpdateUser(c *fiber.Ctx) error {
	id, err := c.ParamsInt("id")
	if err != nil {
		return c.Status(400).SendString(err.Error())
	}

	params := new(models.UpdateUserParams)
	if err := c.BodyParser(params); err != nil {
		return c.Status(400).SendString(err.Error())
	}

	params.ID = int32(id)

	user, err := h.Queries.UpdateUser(context.Background(), *params)
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(user)
}

// DeleteUser deletes a user by id
func (h *UserHandler) DeleteUser(c *fiber.Ctx) error {
	id, err := c.ParamsInt("id")
	if err != nil {
		return c.Status(400).SendString(err.Error())
	}

	err = h.Queries.DeleteUser(context.Background(), int32(id))
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.SendStatus(204)
}

// Login logs in a user
func (h *UserHandler) Login(c *fiber.Ctx) error {
	params := new(struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	})

	if err := c.BodyParser(params); err != nil {
		return c.Status(400).SendString(err.Error())
	}

	user, err := h.Queries.GetUserByEmail(context.Background(), params.Email)
	if err != nil {
		return c.Status(401).SendString("Invalid credentials")
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(params.Password)); err != nil {
		return c.Status(401).SendString("Invalid credentials")
	}

	claims := jwt.MapClaims{
		"user_id": user.ID,
		"exp":     time.Now().Add(time.Hour * 72).Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	t, err := token.SignedString([]byte(config.Config("JWT_SECRET")))
	if err != nil {
		return c.Status(500).SendString(err.Error())
	}

	return c.JSON(fiber.Map{"token": t})
}
