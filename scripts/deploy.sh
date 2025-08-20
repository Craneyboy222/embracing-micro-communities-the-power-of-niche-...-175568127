#!/bin/bash

# Deployment script for enterprise application

# Ensure the latest code is pulled
git pull origin main

# Install any new dependencies
npm install

# Build the application
./scripts/build.sh

# Run database migrations
./scripts/migrate.sh

# Restart application services
pm run restart

# Output deployment completion message
echo "Deployment complete. Application has been updated."
