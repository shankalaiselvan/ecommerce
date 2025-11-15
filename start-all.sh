#!/bin/bash

echo "🚀 Starting E-commerce Microservices..."
echo ""

# Check if MongoDB is running
echo "📦 Checking MongoDB instances..."
if ! docker ps | grep -q mongo-users; then
    echo "⚠️  MongoDB containers not running. Starting with Docker Compose..."
    docker-compose up -d
    echo "⏳ Waiting for MongoDB to be ready..."
    sleep 5
fi

echo ""
echo "🔧 Starting all microservices..."
echo ""

# Start all services concurrently
npm run start:all

