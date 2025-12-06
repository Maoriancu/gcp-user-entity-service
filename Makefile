.PHONY: help build up down restart logs test clean

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

build: ## Build Docker images
	docker-compose build

up: ## Start services
	docker-compose up -d

down: ## Stop services
	docker-compose down

restart: ## Restart services
	docker-compose restart

logs: ## Show logs
	docker-compose logs -f

test: ## Run all tests
	cd backend && npm test
	cd frontend && npm test

test-backend: ## Run backend tests
	cd backend && npm test && npm run test:e2e

test-frontend: ## Run frontend tests
	cd frontend && npm test

clean: ## Remove containers and volumes
	docker-compose down -v
	docker system prune -f

