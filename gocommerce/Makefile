include .env
export

.PHONY: sqlc migrate run build clean install docker-up docker-down docker-reset

sqlc:
	cd backend/sqlc && sqlc generate

migrate:
	PGPASSWORD=$(DB_PASSWORD) psql -h $(DB_HOST) -p $(DB_PORT) -U $(DB_USER) -d $(DB_NAME) -f backend/sqlc/schema.sql

run:
	cd backend && go run cmd/main.go
	cd backend && go run cmd/main.go > ../backend.log 2>&1

build:
	cd backend && go build -o ../bin/gocommerce cmd/main.go

clean:
	rm -rf bin/

install:
	go install github.com/sqlc-dev/sqlc/cmd/sqlc@latest
	go install github.com/golang-migrate/migrate/v4/cmd/migrate@latest

docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

docker-reset:
	docker-compose down -v
	docker-compose up -d
	sleep 15
	until PGPASSWORD=$(DB_PASSWORD) psql -h $(DB_HOST) -p $(DB_PORT) -U $(DB_USER) -d $(DB_NAME) -c '\q'; do \
	  >&2 echo "Postgres is unavailable - sleeping"; \
	  sleep 1; \
	done
	make migrate