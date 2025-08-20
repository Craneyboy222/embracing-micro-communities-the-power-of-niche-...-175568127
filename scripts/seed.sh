#!/bin/bash

# Database seeding script

# Run seeders using Sequelize
npx sequelize-cli db:seed:all

# Output seeding completion message
echo "Database seeding complete."
