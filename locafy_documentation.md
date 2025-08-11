# Locafy - Complete Project Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Market Analysis - Ngong Area](#market-analysis---ngong-area)
3. [Technical Architecture](#technical-architecture)
4. [System Requirements & Features](#system-requirements--features)
5. [Technology Stack & Security](#technology-stack--security)
6. [Database Design](#database-design)
7. [Development Setup Guide](#development-setup-guide)
8. [API Documentation](#api-documentation)
9. [Security Implementation](#security-implementation)
10. [Deployment Strategy](#deployment-strategy)
11. [Business Model](#business-model)
12. [Marketing Strategy](#marketing-strategy)
13. [Mobile App Strategy](#mobile-app-strategy)
14. [Timeline & Milestones](#timeline--milestones)

## Project Overview

### Vision Statement
Locafy aims to be the premier local services marketplace for Ngong and surrounding areas, connecting service providers with customers through a secure, user-friendly platform that promotes local economic growth.

### Mission
To digitize and streamline local commerce by providing an accessible platform where residents can easily find, book, and pay for local services while enabling service providers to grow their businesses.

### Core Value Proposition
- **For Customers**: One-stop platform to find and book any local service with verified providers
- **For Service Providers**: Digital presence, increased customer reach, and streamlined booking management
- **For Community**: Economic empowerment and digital transformation of local commerce

## Market Analysis - Ngong Area

### Geographic Focus: Ngong Township and Surrounding Areas

#### Primary Coverage Areas
- **Ngong Town Center**: Main commercial hub
- **Karen Area**: High-income residential area
- **Rongai**: Mixed residential and commercial
- **Kiserian**: Growing commercial center
- **Kajiado**: Administrative and commercial area

#### Market Demographics
- **Population**: ~200,000 residents in greater Ngong area
- **Economic Activity**: Mix of urban professionals, small businesses, and service providers
- **Digital Adoption**: Growing smartphone penetration (~70%)
- **Payment Methods**: Mobile money (M-Pesa), cash, and increasingly digital payments

#### Market Opportunity
- **Service Providers**: Estimated 3,000+ informal service providers
- **Potential Users**: 50,000+ smartphone users
- **Market Gap**: No comprehensive local services platform exists
- **Economic Impact**: Opportunity to formalize informal economy

### Target User Segments

#### Service Providers (Supply Side)
1. **Home Services**: Cleaning, repairs, gardening, security
2. **Transportation**: Boda boda riders, taxi drivers, delivery services
3. **Personal Services**: Barbers, salons, tailors, laundry
4. **Technical Services**: Mechanics, electricians, plumbers, IT support
5. **Retail**: Shops, water refill stations, food vendors
6. **Professional Services**: Accountants, lawyers, consultants, developers

#### Customers (Demand Side)
1. **Residents**: Homeowners and renters needing various services
2. **Businesses**: Small businesses needing support services
3. **Professionals**: Busy individuals needing convenience services
4. **Visitors**: People new to the area seeking services

## Technical Architecture

### System Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web Frontend  │    │  Mobile Apps    │    │  Admin Panel    │
│   (React.js)    │    │ (React Native)  │    │   (React.js)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
┌─────────────────────────────────────────────────────────────────┐
│                    API Gateway (Kong/AWS)                       │
└─────────────────────────────────────────────────────────────────┘
                                 │
┌─────────────────────────────────────────────────────────────────┐
│                  Backend Services (Node.js)                     │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│  │Auth Service │ │User Service │ │Order Service│ │Pay Service  ││
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘│
└─────────────────────────────────────────────────────────────────┘
                                 │
┌─────────────────────────────────────────────────────────────────┐
│                     Database Layer                              │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│  │PostgreSQL   │ │    Redis    │ │  MongoDB    │ │  File Store ││
│  │(Main DB)    │ │  (Cache)    │ │(Logs/Chat)  │ │   (AWS S3)  ││
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

### Microservices Architecture

#### Core Services
1. **Authentication Service**: User registration, login, JWT management
2. **User Management Service**: Profiles, verification, ratings
3. **Service Provider Service**: Business profiles, service listings
4. **Order Management Service**: Booking, scheduling, order tracking
5. **Payment Service**: M-Pesa integration, payment processing
6. **Notification Service**: SMS, email, push notifications
7. **Location Service**: GPS tracking, area management
8. **Review & Rating Service**: Feedback system
9. **Chat Service**: Real-time communication

## System Requirements & Features

### Core Platform Features

#### For Service Providers
1. **Business Profile Management**
   - Complete business registration
   - Service catalog management
   - Portfolio/gallery uploads
   - Operating hours and availability
   - Pricing and package management

2. **Order Management**
   - Real-time order notifications
   - Order acceptance/rejection
   - Customer communication tools
   - Service completion tracking
   - Invoice generation

3. **Analytics Dashboard**
   - Earnings tracking
   - Customer analytics
   - Performance metrics
   - Growth insights

#### For Customers
1. **Service Discovery**
   - Category-based browsing
   - Location-based search
   - Filter by ratings, price, availability
   - Service provider profiles
   - Real-time availability

2. **Booking & Ordering**
   - Easy booking interface
   - Scheduling system
   - Multiple payment options
   - Order tracking
   - Delivery options

3. **Communication Tools**
   - In-app messaging
   - Voice/video calls
   - Photo sharing
   - Status updates

#### Platform Management
1. **Admin Dashboard**
   - User management
   - Service provider verification
   - Order monitoring
   - Payment reconciliation
   - Analytics and reporting

2. **Quality Control**
   - Rating and review system
   - Dispute resolution
   - Service provider verification
   - Content moderation

### Service Categories

#### 1. Home Services
- **Cleaning Services**: House cleaning, office cleaning, deep cleaning
- **Repairs & Maintenance**: Plumbing, electrical, carpentry, painting
- **Gardening**: Landscaping, lawn care, plant maintenance
- **Security Services**: Watchmen, security systems installation

#### 2. Transportation & Delivery
- **Personal Transport**: Boda boda, taxi services, airport transfers
- **Delivery Services**: Package delivery, grocery delivery, medication delivery
- **Shopping Assistance**: Market runs, supermarket shopping, errands

#### 3. Personal Care Services
- **Beauty Services**: Hair styling, manicures, makeup, massages
- **Health Services**: Home nursing, physiotherapy, health checkups
- **Fitness**: Personal training, yoga instruction, sports coaching

#### 4. Business Services
- **Professional Services**: Accounting, legal advice, consultancy
- **Technical Services**: IT support, software development, web design
- **Marketing**: Photography, graphic design, social media management

#### 5. Retail & Commerce
- **Shops**: General stores, electronics, clothing, hardware
- **Food & Beverage**: Restaurants, catering, water refill stations
- **Specialized Retail**: Pharmacy, bookstore, auto parts

#### 6. Emergency Services
- **Quick Response**: Plumbing emergencies, electrical issues
- **Health Emergencies**: First aid, medication delivery
- **Transport Emergencies**: Emergency transport, roadside assistance

## Technology Stack & Security

### Recommended Technology Stack

#### Frontend Development
```javascript
// Web Application
- Framework: React.js 18+ with TypeScript
- State Management: Redux Toolkit
- UI Library: Material-UI or Tailwind CSS
- Maps: Google Maps API or Mapbox
- Real-time: Socket.io-client
- Forms: React Hook Form with Yup validation
- HTTP Client: Axios with interceptors
```

#### Backend Development
```javascript
// API Server
- Runtime: Node.js 18+ LTS
- Framework: Express.js with TypeScript
- Authentication: JWT with refresh tokens
- Validation: Joi or Zod
- Documentation: Swagger/OpenAPI 3.0
- Testing: Jest + Supertest
- Code Quality: ESLint + Prettier
```

#### Database & Storage
```sql
-- Primary Database
- PostgreSQL 14+ (ACID compliance, geospatial support)
- Connection Pooling: pg-pool
- Migrations: Knex.js or TypeORM
- Backup: Automated daily backups

-- Caching Layer
- Redis 6+ (sessions, caching, pub/sub)
- Configuration: Cluster mode for high availability

-- File Storage
- AWS S3 or Google Cloud Storage
- CDN: CloudFlare for static assets
- Image Processing: Sharp.js for optimization
```

#### Security Implementation
```javascript
// Security Measures
- HTTPS/TLS 1.3 enforcement
- Rate limiting: express-rate-limit
- CORS configuration
- Helmet.js for HTTP headers
- Input sanitization: DOMPurify
- SQL injection prevention: Parameterized queries
- XSS protection: Content Security Policy
- Authentication: Argon2 for password hashing
- Authorization: RBAC (Role-Based Access Control)
- Data encryption: AES-256 for sensitive data
```

#### Third-Party Integrations
```javascript
// Payment Integration
- M-Pesa Daraja API (Primary)
- PayPal (International users)
- Stripe (Credit/debit cards)

// Communication
- Twilio (SMS notifications)
- SendGrid (Email notifications)
- Firebase Cloud Messaging (Push notifications)

// Maps & Location
- Google Maps API (Primary)
- HERE Maps (Backup)
- Geolocation API

// Analytics
- Google Analytics 4
- Mixpanel (User behavior)
- Sentry (Error monitoring)
```

### Security Best Practices

#### Authentication & Authorization
```javascript
// JWT Implementation
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Token generation with short expiry
const generateTokens = (user) => {
  const accessToken = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
  
  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.REFRESH_SECRET,
    { expiresIn: '7d' }
  );
  
  return { accessToken, refreshToken };
};

// Password hashing
const hashPassword = async (password) => {
  return await bcrypt.hash(password, 12);
};
```

#### Data Protection
```javascript
// Environment variables
- DATABASE_URL=postgresql://...
- JWT_SECRET=strong_random_secret
- ENCRYPTION_KEY=32_byte_key
- MPESA_CONSUMER_KEY=...
- MPESA_CONSUMER_SECRET=...
- MPESA_PASSKEY=...

// Data encryption for sensitive information
const crypto = require('crypto');
const algorithm = 'aes-256-gcm';

const encrypt = (text, key) => {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipher(algorithm, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag();
  return { encrypted, iv: iv.toString('hex'), authTag: authTag.toString('hex') };
};
```

## Database Design

### Core Database Schema

#### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role user_role NOT NULL DEFAULT 'customer',
    avatar_url TEXT,
    is_verified BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TYPE user_role AS ENUM ('customer', 'service_provider', 'admin');
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
```

#### Service Providers Table
```sql
CREATE TABLE service_providers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    business_name VARCHAR(255) NOT NULL,
    business_description TEXT,
    business_license VARCHAR(100),
    tax_pin VARCHAR(20),
    verification_status verification_status DEFAULT 'pending',
    verification_documents JSONB,
    operating_hours JSONB,
    service_radius INTEGER DEFAULT 5, -- km
    is_available BOOLEAN DEFAULT true,
    rating DECIMAL(3,2) DEFAULT 0.00,
    total_reviews INTEGER DEFAULT 0,
    total_orders INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TYPE verification_status AS ENUM ('pending', 'verified', 'rejected');
```

#### Services Table
```sql
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provider_id UUID REFERENCES service_providers(id) ON DELETE CASCADE,
    category_id UUID REFERENCES service_categories(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2),
    price_type price_type DEFAULT 'fixed',
    duration INTEGER, -- minutes
    is_available BOOLEAN DEFAULT true,
    images JSONB,
    requirements TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TYPE price_type AS ENUM ('fixed', 'hourly', 'negotiable');
```

#### Orders Table
```sql
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES users(id),
    provider_id UUID REFERENCES service_providers(id),
    service_id UUID REFERENCES services(id),
    order_number VARCHAR(20) UNIQUE NOT NULL,
    status order_status DEFAULT 'pending',
    total_amount DECIMAL(10,2) NOT NULL,
    service_fee DECIMAL(10,2) DEFAULT 0,
    scheduled_at TIMESTAMP WITH TIME ZONE,
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    customer_location JSONB,
    provider_location JSONB,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TYPE order_status AS ENUM (
    'pending', 'accepted', 'in_progress', 'completed', 
    'cancelled', 'disputed'
);
```

## Development Setup Guide

### Prerequisites
```bash
# Required Software
- Node.js 18+ LTS
- PostgreSQL 14+
- Redis 6+
- Git
- Docker (optional)

# Development Tools
- VS Code with extensions:
  - ES7+ React/Redux/React-Native snippets
  - Prettier
  - ESLint
  - Thunder Client (API testing)
```

### Project Setup

#### 1. Repository Structure
```
locafy-platform/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── app.js
│   ├── tests/
│   ├── migrations/
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── store/
│   │   ├── services/
│   │   └── utils/
│   ├── public/
│   ├── package.json
│   └── .env.example
├── admin-panel/
├── mobile/
├── docs/
└── docker-compose.yml
```

#### 2. Backend Setup
```bash
# Create backend directory
mkdir locafy-backend && cd locafy-backend

# Initialize Node.js project
npm init -y

# Install dependencies
npm install express cors helmet morgan compression
npm install jsonwebtoken bcryptjs joi
npm install pg redis axios twilio
npm install dotenv winston

# Install dev dependencies
npm install -D nodemon jest supertest eslint prettier
npm install -D @types/node @types/express typescript ts-node

# Create basic server structure
mkdir -p src/{controllers,middleware,models,routes,services,utils}
```

#### 3. Environment Configuration
```bash
# Backend .env file
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/locafy_db
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_super_secret_jwt_key
JWT_REFRESH_SECRET=your_refresh_secret_key
BCRYPT_ROUNDS=12

# M-Pesa Configuration
MPESA_ENVIRONMENT=sandbox
MPESA_CONSUMER_KEY=your_consumer_key
MPESA_CONSUMER_SECRET=your_consumer_secret
MPESA_PASSKEY=your_passkey
MPESA_SHORTCODE=174379

# External Services
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_auth_token
SENDGRID_API_KEY=your_sendgrid_key
GOOGLE_MAPS_API_KEY=your_google_maps_key
```

#### 4. Database Setup
```sql
-- Create database
CREATE DATABASE locafy_db;

-- Create user and grant permissions
CREATE USER locafy_user WITH ENCRYPTED PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE locafy_db TO locafy_user;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
```

#### 5. Basic Express Server
```javascript
// src/app.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
require('dotenv').config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/services', require('./routes/services'));
app.use('/api/orders', require('./routes/orders'));

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
```

## API Documentation

### Authentication Endpoints

#### POST /api/auth/register
```javascript
// Customer Registration
{
  "email": "customer@example.com",
  "phone": "+254700000000",
  "password": "securepassword",
  "firstName": "John",
  "lastName": "Doe",
  "role": "customer"
}

// Service Provider Registration
{
  "email": "provider@example.com",
  "phone": "+254700000001",
  "password": "securepassword",
  "firstName": "Jane",
  "lastName": "Smith",
  "role": "service_provider",
  "businessName": "Jane's Cleaning Service",
  "businessDescription": "Professional cleaning services"
}

// Response
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "customer@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "customer"
    },
    "tokens": {
      "accessToken": "jwt_token",
      "refreshToken": "refresh_token"
    }
  }
}
```

#### POST /api/auth/login
```javascript
// Request
{
  "email": "customer@example.com",
  "password": "securepassword"
}

// Response
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "customer@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "customer"
    },
    "tokens": {
      "accessToken": "jwt_token",
      "refreshToken": "refresh_token"
    }
  }
}
```

### Service Endpoints

#### GET /api/services
```javascript
// Query Parameters
?category=cleaning&location=ngong&radius=5&page=1&limit=20

// Response
{
  "success": true,
  "data": {
    "services": [
      {
        "id": "uuid",
        "name": "House Cleaning",
        "description": "Professional house cleaning service",
        "price": 2000,
        "priceType": "fixed",
        "duration": 120,
        "rating": 4.5,
        "provider": {
          "id": "uuid",
          "businessName": "Clean & Shine",
          "rating": 4.8,
          "totalReviews": 150,
          "location": {
            "lat": -1.3669,
            "lng": 36.6509
          }
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```

#### POST /api/orders
```javascript
// Request
{
  "serviceId": "service_uuid",
  "providerId": "provider_uuid",
  "scheduledAt": "2024-01-15T10:00:00Z",
  "customerLocation": {
    "address": "Ngong Town, Kenya",
    "lat": -1.3669,
    "lng": 36.6509
  },
  "notes": "Please bring your own cleaning supplies"
}

// Response
{
  "success": true,
  "data": {
    "order": {
      "id": "order_uuid",
      "orderNumber": "LOC001234",
      "status": "pending",
      "totalAmount": 2000,
      "serviceFee": 200,
      "scheduledAt": "2024-01-15T10:00:00Z"
    }
  }
}
```

## Security Implementation

### Authentication Middleware
```javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');
const { promisify } = require('util');

const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Access token required' });
    }

    const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

module.exports = { authenticateToken };
```

### Rate Limiting
```javascript
// middleware/rateLimiter.js
const rateLimit = require('express-rate-limit');
const RedisStore = require('rate-limit-redis');
const Redis = require('redis');

const redisClient = Redis.createClient({
  url: process.env.REDIS_URL
});

// Different limits for different endpoints
const createRateLimiter = (windowMs, max, message) => {
  return rateLimit({
    store: new RedisStore({
      client: redisClient,
      prefix: 'rl:'
    }),
    windowMs,
    max,
    message: { error: message },
    standardHeaders: true,
    legacyHeaders: false
  });
};

// Export different limiters
module.exports = {
  authLimiter: createRateLimiter(15 * 60 * 1000, 5, 'Too many auth attempts'),
  apiLimiter: createRateLimiter(15 * 60 * 1000, 100, 'Too many requests'),
  orderLimiter: createRateLimiter(60 * 60 * 1000, 10, 'Too many orders per hour')
};
```

### Input Validation
```javascript
// utils/validation.js
const Joi = require('joi');

const userRegistrationSchema = Joi.object({
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^\+254[0-9]{9}$/).required(),
  password: Joi.string().min(8).pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])')).required(),
  firstName: Joi.string().min(2).max(50).required(),
  lastName: Joi.string().min(2).max(50).required(),
  role: Joi.string().valid('customer', 'service_provider').required()
});

const validateRegistration = (req, res, next) => {
  const { error } = userRegistrationSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

module.exports = { validateRegistration };
```

## Deployment Strategy

### Production Infrastructure

#### AWS Architecture
```yaml
# Infrastructure Components
- EC2 Instances: Auto Scaling Group with Load Balancer
- RDS PostgreSQL: Multi-AZ deployment with read replicas
- ElastiCache Redis: Cluster mode for high availability
- S3: Static assets and file storage
- CloudFront: CDN for global content delivery
- Route 53: DNS management
- Certificate Manager: SSL/TLS certificates
- CloudWatch: Monitoring and logging
```

#### Deployment Pipeline
```yaml
# GitHub Actions Workflow
name: Deploy to Production
on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run tests
        run: npm test
      
  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Build Docker image
        run: docker build -t locafy:latest .
      
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to AWS ECS
        run: aws ecs update-service --cluster locafy --service locafy-api
```

### Environment Configuration

#### Production Environment Variables
```bash
# Production .env
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://prod_user:secure_pass@prod-db:5432/locafy_prod
REDIS_URL=redis://prod-redis:6379
JWT_SECRET=ultra_secure_production_secret
BCRYPT_ROUNDS=14

# M-Pesa Production
MPESA_ENVIRONMENT=production
MPESA_CONSUMER_KEY=prod_consumer_key
MPESA_CONSUMER_SECRET=prod_consumer_secret

# Monitoring
SENTRY_DSN=https://your-sentry-dsn
NEW_RELIC_LICENSE_KEY=your_newrelic_key
```

## Business Model

### Revenue Streams

#### 1. Commission-Based Model (Primary)
- **Service Bookings**: 8-12% commission per completed transaction
- **Delivery Services**: 15-20% commission on delivery orders
- **Product Sales**: 5-8% commission on retail transactions

#### 2. Subscription Services
- **Premium Provider Accounts**: KSh 2,000-5,000/month for enhanced features
- **Customer Premium**: KSh 500/month for exclusive benefits and discounts

#### 3. Additional Revenue Streams
- **Advertising**: Featured listings, promoted services
- **Payment Processing**: Small fees on payment transactions
- **Insurance Products**: Partnership with insurance providers
- **Training Programs**: Certification courses for service providers

### Financial Projections (Year 1)

#### Revenue Targets
```
Month 1-3: KSh 50,000 - 200,000 (Beta launch)
Month 4-6: KSh 300,000 - 800,000 (Public launch)
Month 7-9: KSh 1,000,000 - 2,000,000 (Growth phase)
Month 10-12: KSh 2,500,000 - 4,000,000 (Scale phase)

Year 1 Total: KSh 12,000,000 - 20,000,000
```

#### Key Metrics Targets
- **Active Users**: 5,000-10,000 by Year 1
- **Service Providers**: 500-1,000 verified providers
- **Monthly Transactions**: 2,000-5,000 by Year 1
- **Average Order Value**: KSh 1,500-3,000

## Marketing Strategy

### Launch Strategy (Months 1-3)

#### Phase 1: Community Engagement
- **Local Partnerships**: Collaborate with Ngong business associations
- **Word of Mouth**: Referral program with incentives
- **Community Events**: Sponsor local events and markets
- **Social Media**: Facebook and WhatsApp group engagement

#### Phase 2: Digital Marketing
- **Google My Business**: Optimize for local searches
- **Facebook Ads**: Targeted campaigns for Ngong area
- **Content Marketing**: Blog about local business success stories
- **Influencer Partnerships**: Work with local social media personalities

#### Phase 3: Growth Marketing
- **Radio Advertising**: Local radio stations (Hot 96, Classic 105)
- **Print Media**: Local newspapers and bulletin boards
- **SMS Campaigns**: Bulk SMS marketing (with opt-in)
- **Outdoor Advertising**: Strategic billboard placement

### Customer Acquisition Strategy

#### For Customers
- **First Order Discount**: 20% off first service booking
- **Referral Rewards**: KSh 200 credit for each successful referral
- **Loyalty Program**: Points system for repeat customers
- **Social Media Contests**: Engagement-driven promotions

#### For Service Providers
- **Free Registration**: No setup fees for first 6 months
- **Success Stories**: Feature top-performing providers
- **Training Programs**: Free digital marketing workshops
- **Equipment Financing**: Partner with banks for equipment loans

## Mobile App Strategy

### Development