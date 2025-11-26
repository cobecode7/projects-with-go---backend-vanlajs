package database

import (
	"database/sql"
	"fmt"
	"log"

	"gocommerce/internal/config"

	_ "github.com/lib/pq"
	"github.com/mattn/go-sqlite3"
	"github.com/jmoiron/sqlx"
)

var DB *sqlx.DB

func Connect() (*sqlx.DB, error) {
	cfg, err := config.LoadConfig()
	if err != nil {
		return nil, fmt.Errorf("failed to load config: %w", err)
	}
	
	// Register SQLite driver
	if cfg.Database.Driver == "sqlite" {
		sql.Register("sqlite", &sqlite3.SQLiteDriver{})
	}

	var dsn string
	if cfg.Database.Driver == "postgres" {
		dsn = fmt.Sprintf("host=%s port=%s user=%s password=%s dbname=%s sslmode=%s",
			cfg.Database.Host,
			cfg.Database.Port,
			cfg.Database.User,
			cfg.Database.Password,
			cfg.Database.DBName,
			cfg.Database.SSLMode,
		)
	} else if cfg.Database.Driver == "sqlite" {
		dsn = cfg.Database.DBName
	} else {
		return nil, fmt.Errorf("unsupported database driver: %s", cfg.Database.Driver)
	}

	db, err := sqlx.Open(cfg.Database.Driver, dsn)
	if err != nil {
		return nil, fmt.Errorf("failed to connect to database: %w", err)
	}

	if err := db.Ping(); err != nil {
		return nil, fmt.Errorf("failed to ping database: %w", err)
	}

	DB = db
	log.Println("Successfully connected to the database")
	return db, nil
}
