#!/bin/bash

# Database migration script

# Run migrations using Sequelize
npx sequelize-cli db:migrate

# Output migration completion message
echo "Database migrations complete."
