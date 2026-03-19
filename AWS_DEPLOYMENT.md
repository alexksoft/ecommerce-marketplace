# AWS Deployment Guide

## Prerequisites
- AWS Account
- AWS CLI installed and configured
- Domain name (optional)

## 1. Frontend Deployment (S3 + CloudFront)

### Create S3 Bucket
```bash
aws s3 mb s3://your-marketplace-frontend
aws s3 website s3://your-marketplace-frontend --index-document index.html
```

### Configure Bucket Policy
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::your-marketplace-frontend/*"
  }]
}
```

### Create CloudFront Distribution
```bash
aws cloudfront create-distribution \
  --origin-domain-name your-marketplace-frontend.s3.amazonaws.com \
  --default-root-object index.html
```

### Deploy Frontend
```bash
cd frontend
npm run build:prod
aws s3 sync dist/ecommerce-frontend/ s3://your-marketplace-frontend --delete
```

## 2. Backend Deployment (Elastic Beanstalk)

### Initialize EB
```bash
cd backend
eb init -p java-17 marketplace-api --region us-east-1
```

### Create Environment
```bash
eb create marketplace-prod \
  --instance-type t3.small \
  --database.engine mysql \
  --database.size 20 \
  --database.instance db.t3.micro
```

### Deploy
```bash
mvn clean package
eb deploy
```

### Set Environment Variables
```bash
eb setenv \
  SPRING_DATASOURCE_URL=jdbc:mysql://your-rds-endpoint:3306/ecommerce \
  SPRING_DATASOURCE_USERNAME=admin \
  SPRING_DATASOURCE_PASSWORD=your-password \
  JWT_SECRET=your-jwt-secret \
  STRIPE_API_KEY=your-stripe-secret-key
```

## 3. Database (RDS MySQL)

### Create RDS Instance
```bash
aws rds create-db-instance \
  --db-instance-identifier marketplace-db \
  --db-instance-class db.t3.micro \
  --engine mysql \
  --master-username admin \
  --master-user-password your-password \
  --allocated-storage 20 \
  --vpc-security-group-ids sg-xxxxx
```

### Security Group Rules
```bash
aws ec2 authorize-security-group-ingress \
  --group-id sg-xxxxx \
  --protocol tcp \
  --port 3306 \
  --source-group sg-backend
```

## 4. SSL Certificate (ACM)

### Request Certificate
```bash
aws acm request-certificate \
  --domain-name yourdomain.com \
  --validation-method DNS
```

### Attach to CloudFront
Update CloudFront distribution with certificate ARN

## 5. Domain Configuration (Route 53)

### Create Hosted Zone
```bash
aws route53 create-hosted-zone --name yourdomain.com
```

### Add Records
- A record pointing to CloudFront distribution
- CNAME for API subdomain pointing to EB environment

## 6. Environment Variables

### Frontend (environment.prod.ts)
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.yourdomain.com/api',
  stripePublicKey: 'pk_live_your_key'
};
```

### Backend (application-prod.properties)
```properties
spring.datasource.url=${SPRING_DATASOURCE_URL}
spring.datasource.username=${SPRING_DATASOURCE_USERNAME}
spring.datasource.password=${SPRING_DATASOURCE_PASSWORD}
jwt.secret=${JWT_SECRET}
stripe.api.key=${STRIPE_API_KEY}
```

## 7. CI/CD (Optional - GitHub Actions)

### .github/workflows/deploy.yml
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build
        run: |
          cd frontend
          npm install
          npm run build:prod
      - name: Deploy to S3
        run: aws s3 sync frontend/dist/ecommerce-frontend/ s3://your-bucket --delete
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build
        run: |
          cd backend
          mvn clean package
      - name: Deploy to EB
        run: eb deploy
```

## 8. Monitoring

### CloudWatch Alarms
```bash
aws cloudwatch put-metric-alarm \
  --alarm-name high-cpu \
  --alarm-description "Alert when CPU exceeds 80%" \
  --metric-name CPUUtilization \
  --namespace AWS/EC2 \
  --statistic Average \
  --period 300 \
  --threshold 80 \
  --comparison-operator GreaterThanThreshold
```

## 9. Backup Strategy

### RDS Automated Backups
```bash
aws rds modify-db-instance \
  --db-instance-identifier marketplace-db \
  --backup-retention-period 7 \
  --preferred-backup-window "03:00-04:00"
```

## 10. Cost Optimization

- Use t3.micro/small instances for low traffic
- Enable S3 lifecycle policies
- Use CloudFront caching
- Set up auto-scaling for backend
- Use RDS reserved instances for production

## Estimated Monthly Costs (Low Traffic)

- S3: $1-5
- CloudFront: $5-20
- EC2 (t3.small): $15
- RDS (db.t3.micro): $15
- Route 53: $0.50
- **Total: ~$40-60/month**

## Security Checklist

- [ ] Enable HTTPS only
- [ ] Configure CORS properly
- [ ] Use IAM roles instead of access keys
- [ ] Enable CloudTrail logging
- [ ] Set up WAF rules
- [ ] Enable RDS encryption
- [ ] Use Secrets Manager for sensitive data
- [ ] Configure security groups properly
- [ ] Enable MFA for AWS account
- [ ] Regular security audits
