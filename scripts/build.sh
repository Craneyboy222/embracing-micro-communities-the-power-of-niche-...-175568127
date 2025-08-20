#!/bin/bash

# Build script for enterprise application

# Run TypeScript compiler
npx tsc

# Build frontend with React
npm run build:frontend

# Output build completion message
echo "Build complete. Application is ready for deployment."
