# GCP User Entity Service

A full-stack web application built with NestJS and React that allows users to submit their information and view submitted entities in a user-friendly table format. The application is containerized with Docker and designed to run on Google Cloud Platform (GCP) Compute Engine instances.

## Features

- **Backend API**: RESTful API built with NestJS
  - POST endpoint to create new user entities
  - GET endpoint to retrieve all entities
  - Input validation using class-validator
  - CORS enabled for frontend communication

- **Frontend**: Modern React application with Vite
  - User-friendly form for submitting entity information
  - Responsive table displaying all submitted entities
  - Real-time form validation
  - Beautiful, modern UI with gradient design

- **Testing**: Comprehensive test coverage
  - Unit tests for backend services and controllers
  - E2E tests for API endpoints
  - Frontend component tests

- **Docker**: Full containerization support
  - Multi-stage Dockerfiles for optimized builds
  - Docker Compose for local development
  - Production-ready configurations

## Project Structure

```
gcp-user-entity-service/
├── backend/                 # NestJS backend application
│   ├── src/
│   │   ├── entities/        # Entity module (controller, service, DTOs)
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/                # E2E tests
│   ├── Dockerfile
│   └── package.json
├── frontend/                # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service layer
│   │   └── App.tsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml       # Docker Compose configuration
└── README.md
```

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- SSH access to GCP Compute Engine instance (for deployment)

## Local Development

### Option 1: Using Docker Compose (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd gcp-user-entity-service
```

2. Build and start the services:
```bash
docker-compose up --build
```

3. Access the application:
   - Frontend: http://localhost
   - Backend API: http://localhost:8080

### Option 2: Manual Setup

#### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run start:dev
```

The backend will run on http://localhost:8080

#### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
echo "VITE_API_URL=http://localhost:8080" > .env
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on http://localhost:3000

## Testing

### Backend Tests

```bash
cd backend

# Run unit tests
npm test

# Run e2e tests
npm run test:e2e

# Run tests with coverage
npm run test:cov
```

### Frontend Tests

```bash
cd frontend

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## API Endpoints

### POST /entities
Create a new user entity.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "123-456-7890",
  "address": "123 Main St"
}
```

**Response:**
```json
{
  "id": "abc123",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "123-456-7890",
  "address": "123 Main St",
  "createdAt": "2024-01-01T12:00:00.000Z"
}
```

### GET /entities
Retrieve all user entities.

**Response:**
```json
[
  {
    "id": "abc123",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "123-456-7890",
    "address": "123 Main St",
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
]
```

### Example cURL Commands

```bash
# Create an entity
curl -X POST -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john.doe@example.com"}' \
  http://localhost:8080/entities

# Get all entities
curl http://localhost:8080/entities
```

## Deployment to GCP Compute Engine

### Prerequisites

- GCP Compute Engine instance with Docker installed
- SSH access with private key
- Security groups configured to allow ports 80 and 8080

### Deployment Steps

1. **Connect to the GCP instance:**
```bash
ssh -i <path_to_private_key> candidate@<instance_ip>
```

2. **Clone the repository on the instance:**
```bash
git clone <repository-url>
cd gcp-user-entity-service
```

3. **Build and start the services:**
```bash
docker-compose up -d --build
```

4. **Verify the services are running:**
```bash
docker-compose ps
```

5. **Check the logs:**
```bash
docker-compose logs -f
```

6. **Access the application:**
   - Frontend: http://<instance_ip>
   - Backend API: http://<instance_ip>:8080

### Updating the Application

1. **Pull the latest changes:**
```bash
git pull
```

2. **Rebuild and restart:**
```bash
docker-compose down
docker-compose up -d --build
```

### Troubleshooting

- **Check if ports are open:**
```bash
sudo netstat -tulpn | grep -E ':(80|8080)'
```

- **Check Docker containers:**
```bash
docker ps
docker logs <container_name>
```

- **Restart services:**
```bash
docker-compose restart
```

## Environment Variables

### Backend

- `PORT`: Server port (default: 8080)
- `NODE_ENV`: Environment (development/production)
- `FRONTEND_URL`: Frontend URL for CORS (default: http://localhost:3000)

### Frontend

- `VITE_API_URL`: Backend API URL (default: /api for production, http://localhost:8080 for development)

## Technology Stack

- **Backend:**
  - NestJS 10.x
  - TypeScript
  - class-validator for validation
  - Jest for testing

- **Frontend:**
  - React 18.x
  - TypeScript
  - Vite
  - Axios for HTTP requests
  - Vitest for testing

- **Infrastructure:**
  - Docker
  - Docker Compose
  - Nginx (for frontend production)

## Development Scripts

### Backend

- `npm run start`: Start production server
- `npm run start:dev`: Start development server with watch mode
- `npm run build`: Build the application
- `npm test`: Run unit tests
- `npm run test:e2e`: Run e2e tests

### Frontend

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm test`: Run tests

## Notes

- The backend stores entities in memory. Data will be lost on server restart.
- For production use, consider implementing a database (PostgreSQL, MongoDB, etc.).
- The frontend uses nginx in production to serve static files and proxy API requests.
- CORS is configured to allow requests from the frontend domain.

## License

MIT

## Author

Created as part of a GCP deployment exercise.
