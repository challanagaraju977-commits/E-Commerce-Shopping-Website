# Backend Setup Guide for ElectroHub

Complete guide for setting up the backend services for ElectroHub e-commerce platform.

## Prerequisites

- Node.js (v14.0 or higher)
- npm or yarn
- MongoDB or MySQL installed
- Postman (for API testing)
- Git

---

## Setup Option 1: Node.js + Express Backend

### 1. Create Backend Directory Structure

```bash
mkdir backend
cd backend

# Create project structure
mkdir config models routes controllers middleware
touch server.js package.json .env
```

### 2. Initialize Package and Install Dependencies

```bash
npm init -y

npm install express dotenv cors mongoose bcryptjs jsonwebtoken express-validator
npm install stripe razorpay nodemailer
npm install --save-dev nodemon
```

### 3. Create .env File

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/electrohub
# OR for MySQL:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=electrohub

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_key
STRIPE_PUBLIC_KEY=pk_test_your_public_key

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Frontend
FRONTEND_URL=http://localhost:3000
```

### 4. Basic Server Setup (server.js)

```javascript
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('DB error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/users'));
app.use('/api/payment', require('./routes/payment'));

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

### 5. Update package.json scripts

```json
"scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest"
}
```

---

## Setup Option 2: Python + Flask Backend

### 1. Create Python Virtual Environment

```bash
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 2. Create requirements.txt and Install

```bash
pip install flask flask-cors flask-sqlalchemy python-dotenv
pip install stripe razorpay
pip install flask-jwt-extended bcrypt
pip install flask-mail flask-migrate

pip freeze > requirements.txt
```

### 3. Create .env File (same as above)

### 4. Basic Flask App (app.py)

```python
from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Database Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///electrohub.db')
db = SQLAlchemy(app)

# Import blueprints
from routes import auth, products, orders, users, payment

app.register_blueprint(auth.bp)
app.register_blueprint(products.bp)
app.register_blueprint(orders.bp)
app.register_blueprint(users.bp)
app.register_blueprint(payment.bp)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
```

---

## Database Schema

### ⚠️ IMPORTANT: Complete Database Setup

For comprehensive database schemas including all collections/tables, indexes, and seed data, see **[DATABASE_SETUP.md](DATABASE_SETUP.md)**.

That file includes:
- ✅ **MongoDB**: 10 complete collections with validation rules and indexes
- ✅ **MySQL**: 24 tables with relationships and constraints
- ✅ **Initialization scripts** for both databases
- ✅ **Sample data** and coupons
- ✅ **Backup strategies**
- ✅ **Common queries** and maintenance tasks

### Quick Reference: Core Collections/Tables

#### Users Collection/Table
- Stores user accounts, addresses, preferences
- Indexes: email (unique), role, created_at

#### Products Collection/Table
- Stores product catalog with images and specifications
- Indexes: full-text search, category, brand, rating

#### Orders Collection/Table
- Stores order records with items, payment info, tracking
- Indexes: user_id, order_number (unique), status, created_at

#### Reviews Collection/Table
- Stores product reviews with ratings and images
- Indexes: product_id, user_id, rating, status

#### Cart Collection/Table
- Stores shopping cart for each user
- Indexes: user_id (unique), TTL for cleanup

#### Wishlist Collection/Table
- Stores user wishlists with price tracking history
- Indexes: user_id (unique), product_id, price_alert status

#### Payments Collection/Table
- Stores payment transactions from all gateways
- Indexes: transaction_id (unique), order_id, status, user_id

#### Recommendations Collection/Table
- Stores user profiles, view history, purchase history for ML
- Indexes: user_id (unique), last_updated

---

## API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh-token
POST /api/auth/forgot-password
POST /api/auth/reset-password
```

### Products
```
GET /api/products
GET /api/products/:id
POST /api/products (admin)
PUT /api/products/:id (admin)
DELETE /api/products/:id (admin)
GET /api/products/search?q=query
```

### Orders
```
POST /api/orders
GET /api/orders
GET /api/orders/:id
PUT /api/orders/:id/status (admin)
```

### Users
```
GET /api/users/profile
PUT /api/users/profile
GET /api/users/wishlist
POST /api/users/wishlist
```

### Payments
```
POST /api/payment/stripe/intent
POST /api/payment/razorpay/order
POST /api/payment/verify
GET /api/payment/history
```

---

## Payment Gateway Integration

### Stripe Integration

```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

app.post('/api/payment/stripe/intent', async (req, res) => {
    try {
        const { amount } = req.body;
        
        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount * 100, // Convert to paise
            currency: 'inr',
            metadata: {
                orderId: req.body.orderId
            }
        });
        
        res.json({ clientSecret: paymentIntent.client_secret });
    } catch(error) {
        res.status(400).json({ error: error.message });
    }
});
```

### Razorpay Integration

```javascript
const Razorpay = require('razorpay');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

app.post('/api/payment/razorpay/order', async (req, res) => {
    try {
        const { amount } = req.body;
        
        const order = await razorpay.orders.create({
            amount: amount * 100,
            currency: 'INR',
            receipt: 'order_' + Date.now()
        });
        
        res.json({ orderId: order.id });
    } catch(error) {
        res.status(400).json({ error: error.message });
    }
});
```

---

## Email Configuration

```javascript
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

// Send order confirmation email
async function sendOrderEmail(orderData) {
    await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: orderData.userEmail,
        subject: 'Order Confirmation - ElectroHub',
        html: `
            <h1>Order #${orderData.orderId}</h1>
            <p>Thank you for your purchase!</p>
            <p>Total: ₹${orderData.total}</p>
        `
    });
}
```

---

## Running the Backend

```bash
# Development
npm run dev

# Production
npm start
```

---

## API Testing with Postman

1. Create a new Postman collection
2. Add environment variables:
   - `baseUrl`: http://localhost:5000
   - `token`: (will be set after login)

3. Test endpoints:
   - Register: POST /api/auth/register
   - Login: POST /api/auth/login
   - Get Products: GET /api/products

---

## Deployment

### Deploy to Heroku

```bash
# Login to Heroku
heroku login

# Create app
heroku create electrohub-api

# Add environment variables
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main
```

### Deploy to AWS

Use AWS EC2 instance or Elastic Beanstalk for deployment

---

## Security Best Practices

- ✅ Use HTTPS/SSL
- ✅ Hash passwords with bcrypt
- ✅ Validate all inputs
- ✅ Implement CORS properly
- ✅ Use JWT for authentication
- ✅ Rate limiting
- ✅ SQL injection prevention
- ✅ XSS protection

---

## Next Steps

1. Complete user authentication
2. Implement product management
3. Setup payment processing
4. Build order management system
5. Setup email notifications
6. Implement reviews/ratings
7. Create admin dashboard
8. Deploy to production

