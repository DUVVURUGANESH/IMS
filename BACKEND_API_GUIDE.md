# Backend API Implementation Guide

This document provides comprehensive guidance for implementing the backend API for the Lab Asset Management System.

## Technology Stack Recommendations

- **Framework**: Node.js with Express.js OR Python with Flask/Django
- **Database**: PostgreSQL or MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **ORM**: Sequelize (Node.js) or SQLAlchemy (Python)

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    id_number VARCHAR(50) UNIQUE NOT NULL,
    user_type VARCHAR(20) NOT NULL CHECK (user_type IN ('Student', 'Faculty')),
    branch VARCHAR(100) NOT NULL,
    mobile VARCHAR(10) NOT NULL,
    gender VARCHAR(10) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Admin Table
```sql
CREATE TABLE admins (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Inventory Table
```sql
CREATE TABLE inventory (
    id SERIAL PRIMARY KEY,
    item_name VARCHAR(255) NOT NULL,
    item_code VARCHAR(50) UNIQUE NOT NULL,
    category VARCHAR(100) NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0,
    min_threshold INTEGER NOT NULL DEFAULT 10,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Stock Received Table
```sql
CREATE TABLE stock_received (
    id SERIAL PRIMARY KEY,
    supplier_name VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    bill_number VARCHAR(100) UNIQUE NOT NULL,
    item_id INTEGER REFERENCES inventory(id) ON DELETE CASCADE,
    quantity_supplied INTEGER NOT NULL,
    supplied_date DATE NOT NULL,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Issues Table
```sql
CREATE TABLE issues (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    item_id INTEGER REFERENCES inventory(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
    expected_return_date DATE NOT NULL,
    returned BOOLEAN DEFAULT FALSE,
    return_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### Authentication Endpoints

#### POST /api/auth/login
**Description**: Authenticate admin user and return JWT token

**Request Body**:
```json
{
  "email": "admin@college.edu",
  "password": "admin123"
}
```

**Response** (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "admin@college.edu",
    "name": "Admin User"
  }
}
```

**Response** (401):
```json
{
  "error": "Invalid credentials"
}
```

#### GET /api/auth/verify
**Description**: Verify JWT token validity

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "valid": true,
  "user": {
    "id": 1,
    "email": "admin@college.edu"
  }
}
```

### Inventory Endpoints

#### GET /api/inventory
**Description**: Get all inventory items with optional filtering

**Query Parameters**:
- `search` (optional): Search by item name or code
- `category` (optional): Filter by category
- `page` (optional): Page number for pagination
- `limit` (optional): Items per page

**Response** (200):
```json
[
  {
    "id": 1,
    "itemName": "Arduino Uno",
    "itemCode": "ARD-001",
    "category": "Electronics",
    "quantity": 50,
    "minThreshold": 10,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-20T14:20:00Z"
  }
]
```

#### GET /api/inventory/:id
**Description**: Get single inventory item

**Response** (200):
```json
{
  "id": 1,
  "itemName": "Arduino Uno",
  "itemCode": "ARD-001",
  "category": "Electronics",
  "quantity": 50,
  "minThreshold": 10
}
```

#### POST /api/inventory
**Description**: Create new inventory item

**Request Body**:
```json
{
  "itemName": "Arduino Uno",
  "itemCode": "ARD-001",
  "category": "Electronics",
  "quantity": 50,
  "minThreshold": 10
}
```

**Response** (201):
```json
{
  "id": 1,
  "itemName": "Arduino Uno",
  "itemCode": "ARD-001",
  "category": "Electronics",
  "quantity": 50,
  "minThreshold": 10
}
```

#### PUT /api/inventory/:id
**Description**: Update inventory item

**Request Body**: Same as POST

**Response** (200): Updated item object

#### DELETE /api/inventory/:id
**Description**: Delete inventory item

**Response** (200):
```json
{
  "message": "Item deleted successfully"
}
```

### Stock Received Endpoints

#### GET /api/stock-received
**Description**: Get all stock received transactions

**Response** (200):
```json
[
  {
    "id": 1,
    "supplierName": "TechSupply Co",
    "companyName": "Electronics Inc",
    "billNumber": "BILL-2024-001",
    "itemId": 1,
    "itemName": "Arduino Uno",
    "quantitySupplied": 20,
    "suppliedDate": "2024-01-15",
    "remarks": "Good condition"
  }
]
```

#### POST /api/stock-received
**Description**: Add new stock received entry and update inventory

**Request Body**:
```json
{
  "supplierName": "TechSupply Co",
  "companyName": "Electronics Inc",
  "billNumber": "BILL-2024-001",
  "itemId": 1,
  "quantitySupplied": 20,
  "suppliedDate": "2024-01-15",
  "remarks": "Good condition"
}
```

**Logic**: 
1. Validate bill number is unique
2. Add stock received record
3. Update inventory quantity: `inventory.quantity += quantitySupplied`

**Response** (201):
```json
{
  "message": "Stock received successfully",
  "stockReceived": { /* stock received object */ },
  "updatedInventory": { /* updated inventory object */ }
}
```

### User Endpoints

#### GET /api/users/:idNumber
**Description**: Get user by ID number

**Response** (200):
```json
{
  "id": 1,
  "name": "John Doe",
  "idNumber": "STU123456",
  "userType": "Student",
  "branch": "Computer Science",
  "mobile": "9876543210",
  "gender": "Male"
}
```

**Response** (404):
```json
{
  "error": "User not found"
}
```

#### POST /api/users
**Description**: Create new user

**Request Body**:
```json
{
  "name": "John Doe",
  "idNumber": "STU123456",
  "userType": "Student",
  "branch": "Computer Science",
  "mobile": "9876543210",
  "gender": "Male"
}
```

**Response** (201): User object

### Issue/Return Endpoints

#### GET /api/issues
**Description**: Get all issues with optional filtering

**Query Parameters**:
- `status`: 'pending' or 'returned'
- `userId`: Filter by user ID

**Response** (200):
```json
[
  {
    "id": 1,
    "userId": 1,
    "userName": "John Doe",
    "userIdNumber": "STU123456",
    "itemId": 1,
    "itemName": "Arduino Uno",
    "quantity": 2,
    "issueDate": "2024-01-20",
    "expectedReturnDate": "2024-02-20",
    "returned": false,
    "returnDate": null
  }
]
```

#### POST /api/issues
**Description**: Issue item to user

**Request Body**:
```json
{
  "userId": 1,
  "itemId": 1,
  "quantity": 2,
  "issueDate": "2024-01-20",
  "expectedReturnDate": "2024-02-20"
}
```

**Logic**:
1. Validate quantity <= available stock
2. Create issue record
3. Update inventory: `inventory.quantity -= quantity`

**Response** (201): Issue object

#### PUT /api/issues/:id/return
**Description**: Mark item as returned

**Request Body**:
```json
{
  "returnDate": "2024-02-15"
}
```

**Logic**:
1. Update issue: `returned = true`, set `returnDate`
2. Update inventory: `inventory.quantity += quantity`

**Response** (200): Updated issue object

#### GET /api/issues/user/:idNumber
**Description**: Get user's complete issue history

**Response** (200): Array of issue objects

### Analytics Endpoints

#### GET /api/analytics/overview
**Description**: Get dashboard statistics

**Response** (200):
```json
{
  "totalItems": 150,
  "lowStockItems": 12,
  "totalIssues": 324,
  "pendingReturns": 45
}
```

**SQL Logic**:
```sql
SELECT 
  COUNT(*) as totalItems,
  COUNT(CASE WHEN quantity <= min_threshold THEN 1 END) as lowStockItems
FROM inventory;

SELECT COUNT(*) as totalIssues FROM issues;
SELECT COUNT(*) as pendingReturns FROM issues WHERE returned = FALSE;
```

#### GET /api/analytics/low-stock
**Description**: Get items with low stock

**Response** (200):
```json
[
  {
    "id": 1,
    "itemName": "Arduino Uno",
    "quantity": 5,
    "minThreshold": 10
  }
]
```

**SQL**:
```sql
SELECT * FROM inventory WHERE quantity <= min_threshold ORDER BY quantity ASC;
```

#### GET /api/analytics/most-issued
**Description**: Get most frequently issued items

**Query Parameters**: `limit` (default: 10)

**Response** (200):
```json
[
  {
    "itemId": 1,
    "itemName": "Arduino Uno",
    "issueCount": 45
  }
]
```

**SQL**:
```sql
SELECT 
  i.item_id, 
  inv.item_name, 
  COUNT(*) as issue_count
FROM issues i
JOIN inventory inv ON i.item_id = inv.id
GROUP BY i.item_id, inv.item_name
ORDER BY issue_count DESC
LIMIT 10;
```

#### GET /api/analytics/pending-returns
**Description**: Get all pending returns

**Response** (200): Array of pending issues

#### GET /api/analytics/monthly-stock
**Description**: Get monthly stock received data

**Query Parameters**: `months` (default: 6)

**Response** (200):
```json
[
  {
    "month": "2024-01",
    "stockReceived": 150
  },
  {
    "month": "2024-02",
    "stockReceived": 200
  }
]
```

**SQL**:
```sql
SELECT 
  DATE_TRUNC('month', supplied_date) as month,
  SUM(quantity_supplied) as stock_received
FROM stock_received
WHERE supplied_date >= NOW() - INTERVAL '6 months'
GROUP BY DATE_TRUNC('month', supplied_date)
ORDER BY month ASC;
```

#### GET /api/analytics/user-category-usage
**Description**: Get usage statistics by user type

**Response** (200):
```json
{
  "students": 250,
  "faculty": 74
}
```

**SQL**:
```sql
SELECT 
  u.user_type,
  COUNT(i.id) as issue_count
FROM issues i
JOIN users u ON i.user_id = u.id
GROUP BY u.user_type;
```

#### GET /api/analytics/reorder-recommendations
**Description**: Get items that need reordering

**Response** (200):
```json
[
  {
    "id": 1,
    "itemName": "Arduino Uno",
    "quantity": 5,
    "minThreshold": 10,
    "suggestedOrder": 15
  }
]
```

**Logic**: Items where `quantity <= minThreshold`
Suggested order = `max(minThreshold * 2 - quantity, minThreshold)`

## Implementation Example (Node.js/Express)

### Server Setup (server.js)
```javascript
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = 'your-secret-key-change-in-production';

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.sendStatus(401);
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Apply authentication to all /api routes except /api/auth/login
app.use('/api', (req, res, next) => {
  if (req.path === '/auth/login') {
    next();
  } else {
    authenticateToken(req, res, next);
  }
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/inventory', require('./routes/inventory'));
app.use('/api/stock-received', require('./routes/stockReceived'));
app.use('/api/users', require('./routes/users'));
app.use('/api/issues', require('./routes/issues'));
app.use('/api/analytics', require('./routes/analytics'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Example Route (routes/auth.js)
```javascript
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jwt');
const db = require('../database');

const JWT_SECRET = 'your-secret-key';

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const admin = await db.query(
      'SELECT * FROM admins WHERE email = $1',
      [email]
    );
    
    if (admin.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const validPassword = await bcrypt.compare(
      password,
      admin.rows[0].password_hash
    );
    
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: admin.rows[0].id, email: admin.rows[0].email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({
      token,
      user: {
        id: admin.rows[0].id,
        email: admin.rows[0].email,
        name: admin.rows[0].name
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
```

## Default Admin Account

Create a default admin account in your database:

```sql
-- Password: admin123
INSERT INTO admins (email, password_hash, name) VALUES (
  'admin@college.edu',
  '$2b$10$YourHashedPasswordHere',
  'Admin User'
);
```

To generate password hash:
```javascript
const bcrypt = require('bcrypt');
const hash = await bcrypt.hash('admin123', 10);
console.log(hash);
```

## Environment Variables (.env)
```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=lab_asset_db
DB_USER=postgres
DB_PASSWORD=yourpassword
JWT_SECRET=your-super-secret-key-change-this
NODE_ENV=development
```

## Testing the API

Use Postman or curl to test endpoints:

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@college.edu","password":"admin123"}'

# Get inventory (with token)
curl -X GET http://localhost:5000/api/inventory \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Deployment Recommendations

1. **Frontend**: Deploy on Vercel, Netlify, or AWS S3 + CloudFront
2. **Backend**: Deploy on Heroku, AWS EC2, or DigitalOcean
3. **Database**: Use managed PostgreSQL (AWS RDS, DigitalOcean Managed Database)
4. **Environment**: Use proper environment variables for production
5. **Security**: 
   - Enable HTTPS
   - Use strong JWT secrets
   - Implement rate limiting
   - Add request validation
   - Enable CORS only for trusted origins

## Additional Features to Consider

1. Email notifications for low stock
2. PDF report generation
3. Barcode/QR code scanning
4. Image upload for items
5. Audit logs
6. Role-based access control (multiple admin levels)
7. Export to Excel
8. Advanced analytics dashboards

---

For questions or support, contact the development team.
