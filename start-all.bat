@echo off
echo Starting E-commerce Microservices...
echo.

echo Checking MongoDB instances...
docker ps | findstr mongo-users >nul
if errorlevel 1 (
    echo MongoDB containers not running. Starting with Docker Compose...
    docker-compose up -d
    echo Waiting for MongoDB to be ready...
    timeout /t 5 /nobreak >nul
)

echo.
echo Starting all microservices...
echo.

npm run start:all

