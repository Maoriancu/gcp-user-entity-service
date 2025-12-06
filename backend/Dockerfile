# Stage 1: Build 🏗️
FROM node:18-alpine AS builder
WORKDIR /usr/src/app

# 1. Copy ALL files first (source, package.json, configs)
COPY . .

# 2. Install ALL dependencies (dev and prod)
RUN npm ci

# 3. Build the NestJS project, creating /dist
RUN npm run build

# ----------------------------------------------------------------------
# Stage 2: Production (Final Image) 🚀
FROM node:18-alpine AS production
WORKDIR /usr/src/app

# 1. Copy ONLY the package.json to define the project
COPY package.json ./

# 2. CRITICAL FIX: Copy the entire node_modules directory from the builder.
# This guarantees all necessary runtime dependencies are present.
COPY --from=builder /usr/src/app/node_modules ./node_modules

# 3. Copy the compiled files
COPY --from=builder /usr/src/app/dist ./dist

# 4. Expose port 
EXPOSE 8080

# 5. Run the application (using the robust pathing with the dot prefix)
CMD ["node", "./dist/main.js"]