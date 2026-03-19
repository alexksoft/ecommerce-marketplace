#!/bin/bash

# AWS Deployment Script for E-Commerce Marketplace

echo "Building Angular Frontend..."
cd frontend
npm run build:prod

echo "Uploading to S3..."
aws s3 sync dist/ecommerce-frontend/ s3://your-bucket-name --delete

echo "Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"

echo "Building Spring Boot Backend..."
cd ../backend
mvn clean package

echo "Deploying to Elastic Beanstalk..."
eb deploy

echo "Deployment complete!"
