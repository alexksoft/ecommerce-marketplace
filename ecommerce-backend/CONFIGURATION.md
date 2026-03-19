# Spring Boot Configuration Guide

## Configuration Files

### application.yml (Default)
Main configuration file used for local development.

### application-dev.yml (Development)
- Creates fresh database on each startup
- Verbose logging
- SQL query logging enabled

### application-prod.yml (Production)
- Uses environment variables
- Minimal logging
- Database validation only (no auto-creation)

## Usage

### Run with Default Profile
```bash
mvn spring-boot:run
```

### Run with Development Profile
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### Run with Production Profile
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=prod
```

Or set environment variable:
```bash
export SPRING_PROFILES_ACTIVE=prod
mvn spring-boot:run
```

## Environment Variables (Production)

### Required
```bash
export SPRING_DATASOURCE_URL=jdbc:mysql://your-rds-endpoint:3306/ecommerce_marketplace
export SPRING_DATASOURCE_USERNAME=admin
export SPRING_DATASOURCE_PASSWORD=your-secure-password
export JWT_SECRET=your-long-random-secret-key-min-256-bits
export STRIPE_API_KEY=sk_live_your_stripe_secret_key
```

### Optional
```bash
export PORT=8080
export JWT_EXPIRATION=86400000
```

## Configuration Properties

### Database
- **url**: MySQL connection string
- **username**: Database user
- **password**: Database password
- **ddl-auto**: 
  - `update` - Update schema (default)
  - `create-drop` - Recreate on startup (dev)
  - `validate` - Only validate (prod)

### JWT
- **secret**: Secret key for JWT signing (min 256 bits)
- **expiration**: Token expiration in milliseconds (default: 24 hours)

### Stripe
- **api.key**: Stripe secret key
  - Test: `sk_test_...`
  - Live: `sk_live_...`

### File Upload
- **max-file-size**: Maximum file size (default: 10MB)
- **max-request-size**: Maximum request size (default: 10MB)

### Server
- **port**: Application port (default: 8080)

### Logging
- **root**: Root logging level
- **com.marketplace.ecommerce**: Application logging level

## AWS Elastic Beanstalk Configuration

### Set Environment Variables
```bash
eb setenv \
  SPRING_PROFILES_ACTIVE=prod \
  SPRING_DATASOURCE_URL=jdbc:mysql://rds-endpoint:3306/ecommerce \
  SPRING_DATASOURCE_USERNAME=admin \
  SPRING_DATASOURCE_PASSWORD=password \
  JWT_SECRET=your-secret \
  STRIPE_API_KEY=sk_live_xxx
```

### Or use .ebextensions/environment.config
```yaml
option_settings:
  aws:elasticbeanstalk:application:environment:
    SPRING_PROFILES_ACTIVE: prod
    SPRING_DATASOURCE_URL: jdbc:mysql://rds-endpoint:3306/ecommerce
    SPRING_DATASOURCE_USERNAME: admin
    JWT_SECRET: your-secret
    STRIPE_API_KEY: sk_live_xxx
```

## Docker Configuration

### Dockerfile
```dockerfile
FROM openjdk:17-jdk-slim
COPY target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

### docker-compose.yml
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "8080:8080"
    environment:
      - SPRING_PROFILES_ACTIVE=prod
      - SPRING_DATASOURCE_URL=jdbc:mysql://db:3306/ecommerce
      - SPRING_DATASOURCE_USERNAME=root
      - SPRING_DATASOURCE_PASSWORD=root
      - JWT_SECRET=your-secret
      - STRIPE_API_KEY=sk_test_xxx
    depends_on:
      - db
  
  db:
    image: mysql:8.0
    environment:
      - MYSQL_ROOT_PASSWORD=root
      - MYSQL_DATABASE=ecommerce_marketplace
    ports:
      - "3306:3306"
```

## Security Best Practices

### JWT Secret
Generate secure secret:
```bash
openssl rand -base64 64
```

### Database Password
Use strong passwords in production:
```bash
openssl rand -base64 32
```

### Stripe Keys
- Never commit API keys to git
- Use test keys for development
- Use live keys only in production
- Rotate keys periodically

## Troubleshooting

### Database Connection Failed
```yaml
# Add to datasource URL
?allowPublicKeyRetrieval=true&useSSL=false
```

### Port Already in Use
```yaml
server:
  port: 8081
```

### JWT Token Invalid
- Check secret key matches
- Verify token not expired
- Ensure 256-bit minimum secret

### File Upload Failed
```yaml
spring:
  servlet:
    multipart:
      max-file-size: 50MB
      max-request-size: 50MB
```

## Profile-Specific Behavior

### Default (application.yml)
- Local development
- Auto-create database
- Moderate logging

### Development (application-dev.yml)
- Fresh database each run
- Verbose logging
- SQL query logging
- Stack traces

### Production (application-prod.yml)
- Environment variables
- Minimal logging
- No auto-schema changes
- Error messages only

## Monitoring

### Actuator Endpoints (Optional)
Add to pom.xml:
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

Add to application.yml:
```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics
  endpoint:
    health:
      show-details: always
```

Access: `http://localhost:8080/actuator/health`
