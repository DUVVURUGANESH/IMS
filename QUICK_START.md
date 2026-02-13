# Quick Start Guide - Lab Asset Management System

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- A backend API (see BACKEND_API_GUIDE.md for implementation)

## Installation Steps

### 1. Extract and Navigate to Project

```bash
cd lab-asset-management
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- React & React DOM
- React Router
- Bootstrap & React-Bootstrap
- Axios (HTTP client)
- Chart.js & React-ChartJS-2
- React Toastify (notifications)
- React Icons
- JWT Decode
- date-fns

### 3. Configure Backend API

Open `src/config/api.js` and update the API base URL:

```javascript
const API_CONFIG = {
  BASE_URL: 'http://your-backend-url:5000/api', // Change this
  // ... rest of config
};
```

Or set environment variable:

```bash
export REACT_APP_API_URL=http://your-backend-url:5000/api
```

### 4. Start Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

## Default Login Credentials

```
Email: admin@college.edu
Password: admin123
```

**⚠️ Important**: Change these credentials in your backend database for production use!

## Project Structure

```
lab-asset-management/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.js
│   │   │   └── Login.css
│   │   ├── Common/
│   │   │   ├── Navbar.js
│   │   │   ├── Navbar.css
│   │   │   ├── LoadingSpinner.js
│   │   │   ├── ConfirmModal.js
│   │   │   └── ProtectedRoute.js
│   │   ├── Dashboard/
│   │   │   └── Dashboard.js
│   │   ├── Inventory/
│   │   │   ├── InventoryList.js
│   │   │   └── AddEditInventory.js
│   │   ├── StockReceived/
│   │   │   └── StockReceived.js
│   │   ├── IssueItem/
│   │   │   ├── IssueItem.js
│   │   │   ├── UserLookup.js
│   │   │   ├── CreateUser.js
│   │   │   ├── IssueForm.js
│   │   │   └── ReturnItem.js
│   │   └── Analytics/
│   │       └── Analytics.js
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── inventoryService.js
│   │   ├── stockService.js
│   │   ├── userService.js
│   │   └── analyticsService.js
│   ├── utils/
│   │   ├── constants.js
│   │   ├── validators.js
│   │   └── formatters.js
│   ├── config/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── README.md
├── BACKEND_API_GUIDE.md
└── .gitignore
```

## Features Overview

### 1. Authentication
- Secure JWT-based login
- Email and password validation
- Auto logout on token expiry
- Protected routes

### 2. Dashboard
- Quick overview of system statistics
- Total items, low stock alerts
- Total issues and pending returns
- Visual cards with icons

### 3. Inventory Management
- View all inventory items in a table
- Add new items with validation
- Edit existing items
- Delete items with confirmation
- Search functionality
- Filter by category
- Stock status badges (In Stock/Low Stock/Out of Stock)

### 4. Stock Received
- Record incoming stock from suppliers
- Supplier and company information
- Bill number tracking (unique validation)
- Date validation (no future dates)
- Automatic inventory quantity update
- Remarks for quality issues

### 5. Issue/Return Items

**Issue Tab**:
- Search user by ID number
- Auto-fetch user details if exists
- Create new user if not found
- View complete user history
- Issue items with validation
- Expected return date tracking
- Stock availability check

**Return Tab**:
- View all pending returns
- Mark items as returned
- Automatic inventory update on return

### 6. Analytics
- Dashboard with key metrics
- Monthly stock received line chart
- Most issued items bar chart
- User category usage (Student vs Faculty) doughnut chart
- Low stock items table
- Reorder recommendations
- Export to CSV functionality

## Using the System

### Adding Inventory Items

1. Go to **Inventory** page
2. Click **Add Item** button
3. Fill in:
   - Item Name
   - Item Code (unique)
   - Category
   - Quantity
   - Minimum Threshold
4. Click **Save**

### Recording Stock Received

1. Go to **Enter Stock Received** page
2. Fill in:
   - Supplier Name
   - Company Name
   - Bill Number (must be unique)
   - Select Item from dropdown
   - Quantity Supplied
   - Supplied Date
   - Remarks (optional)
3. Click **Save Stock Received**
4. Inventory will be automatically updated

### Issuing Items

1. Go to **Issue Item** page
2. **Issue Item** tab:
   - Enter student/faculty ID number
   - Click Search
   - If user exists:
     - User details will display
     - Issue history will show
     - Fill issue form and submit
   - If user doesn't exist:
     - Create user form will appear
     - Fill user details
     - Click Create User
     - Then proceed to issue items

### Returning Items

1. Go to **Issue Item** page
2. Click **Return Item** tab
3. View all pending returns
4. Click **Mark as Returned** button for the item
5. Inventory is automatically updated

### Viewing Analytics

1. Go to **Analytics** page
2. View:
   - Summary cards (Total Items, Low Stock, Issues, Pending Returns)
   - Monthly stock trends chart
   - User category pie chart
   - Most issued items chart
   - Low stock table (with export option)
   - Reorder recommendations (with export option)
3. Click **Export CSV** to download data

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Deployment Options

**Frontend**:
- Vercel: `npm install -g vercel && vercel`
- Netlify: Drag and drop `build` folder
- GitHub Pages: `npm install -g gh-pages && npm run deploy`

**Backend** (see BACKEND_API_GUIDE.md):
- Heroku
- AWS EC2
- DigitalOcean
- Railway

## Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Troubleshooting

### API Connection Error
- Verify backend is running
- Check API URL in `src/config/api.js`
- Ensure CORS is enabled in backend
- Check browser console for errors

### Login Not Working
- Verify backend `/api/auth/login` endpoint is working
- Check credentials match database
- Inspect network tab in browser dev tools

### Charts Not Displaying
- Ensure Chart.js is installed: `npm install chart.js react-chartjs-2`
- Check data format matches chart requirements
- Look for console errors

### Build Errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Performance Optimization

The system includes:
- Lazy loading of components
- Optimized re-renders with React hooks
- Efficient state management
- Debounced search inputs
- Pagination for large datasets

## Security Best Practices

1. **Never commit** `.env` files to version control
2. **Use HTTPS** in production
3. **Change default** admin credentials
4. **Implement** rate limiting on backend
5. **Validate** all user inputs
6. **Keep dependencies** updated: `npm audit fix`

## Getting Help

- Check `README.md` for comprehensive documentation
- See `BACKEND_API_GUIDE.md` for API implementation
- Review code comments for specific functionality
- Check browser console for runtime errors

## Next Steps

1. Set up backend API (see BACKEND_API_GUIDE.md)
2. Configure database
3. Test all features thoroughly
4. Customize categories and branches for your college
5. Add college logo and branding
6. Set up automated backups
7. Deploy to production

## License

MIT License - Feel free to use and modify for your institution.

---

**Happy Managing! 🎓🔬**
