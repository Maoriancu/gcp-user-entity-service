# Stage 1: Build
FROM node:18-alpine AS development
WORKDIR /app

# Accept build arg for API URL
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Build the Vite app (reads import.meta.env.VITE_API_URL)
RUN npm run build

# Stage 2: Production (Nginx)
FROM nginx:alpine AS production
COPY --from=development /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]