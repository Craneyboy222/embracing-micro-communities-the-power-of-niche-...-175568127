#!/bin/bash

# Test script for enterprise application

# Run unit tests using Jest
npm run test:unit

# Run end-to-end tests using Cypress
npm run test:e2e

# Output test completion message
echo "All tests completed. Check above for results."
