# Lab Asset Management System

A production-ready Lab Asset Management System designed for Engineering Colleges.

## Features

- 🔐 Secure Authentication (JWT-based)
- 📦 Complete Inventory Management
- 📥 Stock Receiving Module
- 📤 Item Issue/Return Tracking
- 👥 User Management (Students/Faculty)
- 📊 Analytics Dashboard with Charts
- 📱 Fully Responsive Bootstrap 5 UI
- 🎨 Modern, Professional Interface

## Tech Stack

- **Frontend**: React.js (Create React App)
- **Styling**: Bootstrap 5, React-Bootstrap
- **Charts**: Chart.js, React-ChartJS-2
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Notifications**: React Toastify

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API (see Backend Setup section)

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd lab-asset-management
```

2. Install dependencies
```bash
npm install
```

3. Configure API endpoint
- Open `src/config/api.js`
- Update `BASE_URL` to your backend API URL

4. Start development server
```bash
npm start
```

The application will open at `http://localhost:3000`

## Production Build

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
lab-asset-management/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   └── Login.jsx
│   │   ├── Common/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ConfirmModal.jsx
│   │   ├── Dashboard/
│   │   │   └── Dashboard.jsx
│   │   ├── Inventory/
│   │   │   ├── InventoryList.jsx
│   │   │   ├── AddEditInventory.jsx
│   │   │   └── InventoryFilters.jsx
│   │   ├── StockReceived/
│   │   │   └── StockReceived.jsx
│   │   ├── IssueItem/
│   │   │   ├── IssueItem.jsx
│   │   │   ├── UserLookup.jsx
│   │   │   ├── CreateUser.jsx
│   │   │   └── ReturnItem.jsx
│   │   └── Analytics/
│   │       └── Analytics.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── inventoryService.js
│   │   ├── stockService.js
│   │   ├── userService.js
│   │   └── analyticsService.js
│   ├── utils/
│   │   ├── validators.js
│   │   ├── formatters.js
│   │   └── constants.js
│   ├── config/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Default Login Credentials

- **Email**: admin@college.edu
- **Password**: admin123

## API Endpoints Required

The frontend expects the following API endpoints:

### Authentication
- POST `/api/auth/login` - Login
- POST `/api/auth/logout` - Logout
- GET `/api/auth/verify` - Verify token

### Inventory
- GET `/api/inventory` - Get all items
- GET `/api/inventory/:id` - Get single item
- POST `/api/inventory` - Create item
- PUT `/api/inventory/:id` - Update item
- DELETE `/api/inventory/:id` - Delete item

### Stock Received
- GET `/api/stock-received` - Get all transactions
- POST `/api/stock-received` - Add new stock

### Users
- GET `/api/users/:idNumber` - Get user by ID
- POST `/api/users` - Create new user
- GET `/api/users` - Get all users

### Issue/Return
- GET `/api/issues` - Get all issues
- POST `/api/issues` - Issue item
- PUT `/api/issues/:id/return` - Return item
- GET `/api/issues/user/:idNumber` - Get user history

### Analytics
- GET `/api/analytics/overview` - Dashboard stats
- GET `/api/analytics/low-stock` - Low stock items
- GET `/api/analytics/most-issued` - Most issued items
- GET `/api/analytics/pending-returns` - Pending returns
- GET `/api/analytics/monthly-stock` - Monthly stock graph

## Features Documentation

### 1. Authentication
- Secure JWT-based authentication
- Email and password validation
- Auto logout on token expiry
- Protected routes

### 2. Inventory Management
- View all inventory items
- Add/Edit/Delete items
- Search and filter by category
- Pagination support
- Stock status indicators (In Stock/Low Stock/Out of Stock)

### 3. Stock Receiving
- Record incoming stock from suppliers
- Update inventory quantities automatically
- Bill number tracking
- Date validation

### 4. Issue/Return Items
- User lookup by ID number
- Auto-fetch user details
- Create new users if not found
- Issue items with expected return dates
- Mark items as returned
- View complete user history

### 5. Analytics
- Total stock overview
- Low stock alerts
- Most issued items
- Pending returns tracking
- Monthly stock trends
- Student vs Faculty usage
- Reorder recommendations
- Export to CSV

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues and questions, please contact the development team.
