package database

import (
	"context"
	"fmt"
	"gocommerce/backend/config"

	"github.com/jackc/pgx/v5/pgxpool"
)

// DB is the database connection pool
var DB *pgxpool.Pool

// Connect connects to the database
func Connect() error {
	connStr := fmt.Sprintf("postgres://%s:%s@%s:%s/%s?sslmode=%s",
		config.Config("DB_USER"),
		config.Config("DB_PASSWORD"),
		config.Config("DB_HOST"),
		config.Config("DB_PORT"),
		config.Config("DB_NAME"),
		config.Config("DB_SSLMODE"),
	)

	pool, err := pgxpool.New(context.Background(), connStr)
	if err != nil {
		return fmt.Errorf("unable to connect to database: %v", err)
	}

	DB = pool

	return nil
}
