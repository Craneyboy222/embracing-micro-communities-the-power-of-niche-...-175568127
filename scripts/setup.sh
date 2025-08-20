#!/bin/bash

# Setup script for enterprise application

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Create database
npx sequelize-cli db:create

# Run migrations
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh

# Build the application
./scripts/build.sh

# Run tests
./scripts/test.sh

# Output setup completion message
echo "Setup complete. You can now start the application."
