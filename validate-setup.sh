#!/bin/bash

# Validation script for the project setup
# This script checks if all required files are present and validates package.json syntax

set -e

echo "🔍 Validating project setup..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ to continue."
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm to continue."
    exit 1
fi

echo "✅ Node.js $(node --version) and npm $(npm --version) are installed"

# Validate package.json files
echo ""
echo "📦 Validating package.json files..."

# Check backend package.json
if [ -f "backend/package.json" ]; then
    echo "✅ backend/package.json exists"
    node -e "JSON.parse(require('fs').readFileSync('backend/package.json', 'utf8'))" && echo "✅ backend/package.json is valid JSON"
else
    echo "❌ backend/package.json is missing"
    exit 1
fi

# Check frontend package.json
if [ -f "frontend/package.json" ]; then
    echo "✅ frontend/package.json exists"
    node -e "JSON.parse(require('fs').readFileSync('frontend/package.json', 'utf8'))" && echo "✅ frontend/package.json is valid JSON"
else
    echo "❌ frontend/package.json is missing"
    exit 1
fi

# Check required directories
echo ""
echo "📁 Checking project structure..."
required_dirs=("backend/src" "frontend/src" "backend/test")
for dir in "${required_dirs[@]}"; do
    if [ -d "$dir" ]; then
        echo "✅ $dir exists"
    else
        echo "❌ $dir is missing"
        exit 1
    fi
done

echo ""
echo "🎉 Project structure validation complete!"
echo ""
echo "To install dependencies, run:"
echo "  cd backend && npm install"
echo "  cd ../frontend && npm install"
echo ""
echo "Or use Docker:"
echo "  docker-compose up --build"

