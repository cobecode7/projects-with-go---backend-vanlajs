package database

import (
	"fmt"
	"io/ioutil"
	"log"
	"path/filepath"
	"sort"
	"strings"

	"gocommerce/internal/config"
)

// Migrate runs all migration files in the migrations directory
func Migrate() error {
	cfg, err := config.LoadConfig()
	if err != nil {
		return fmt.Errorf("failed to load config: %w", err)
	}

	// Get all migration files
	migrationDir := "./migrations"
	files, err := ioutil.ReadDir(migrationDir)
	if err != nil {
		return fmt.Errorf("failed to read migration directory: %w", err)
	}

	// Filter and sort migration files
	var sqlFiles []string
	for _, file := range files {
		if strings.HasSuffix(file.Name(), ".sql") && !strings.Contains(file.Name(), ".down.sql") {
			sqlFiles = append(sqlFiles, file.Name())
		}
	}
	sort.Strings(sqlFiles)

	// Execute each migration file
	for _, file := range sqlFiles {
		log.Printf("Running migration: %s", file)
		content, err := ioutil.ReadFile(filepath.Join(migrationDir, file))
		if err != nil {
			return fmt.Errorf("failed to read migration file %s: %w", file, err)
		}

		// Split content by semicolons to handle multiple statements
		statements := strings.Split(string(content), ";")
		for _, stmt := range statements {
			stmt = strings.TrimSpace(stmt)
			if stmt == "" {
				continue
			}

			_, err := DB.Exec(stmt)
			if err != nil {
				return fmt.Errorf("failed to execute migration statement: %w", err)
			}
		}
		log.Printf("Migration %s completed successfully", file)
	}

	log.Println("All migrations completed successfully")
	return nil
}
