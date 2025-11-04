# 🎯 User Management System

> A professional, full-stack MERN application for managing users with authentication, role-based access control, and a modern UI.

[![Status](https://img.shields.io/badge/status-active-success.svg)]()
[![Version](https://img.shields.io/badge/version-1.1.0-blue.svg)]()
[![License](https://img.shields.io/badge/license-MIT-blue.svg)]()

---

## 📋 Table of Contents

- [Features](#-features)
- [Quick Start](#-quick-start)
- [Admin Credentials](#-admin-credentials)
- [User Management](#-user-management)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Documentation](#-documentation)

---

## ✨ Features

### 🔐 Authentication & Security
- ✅ User registration with date of birth
- ✅ Secure login with JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes and API endpoints
- ✅ Token-based sessions (30-day expiration)
- ✅ Automatic logout on token expiration

### 👥 User Management
- ✅ **Create** new users (Admin only)
- ✅ **View** all users with pagination
- ✅ **Update** user details (Admin only)
- ✅ **Delete** users (Admin only)
- ✅ **Change user roles** (Admin only)
- ✅ **Manage user status** (Active/Inactive/Suspended)
- ✅ User avatars with initials
- ✅ Date of birth tracking

### 🎨 Modern UI
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Cyan/teal themed interface
- ✅ Color-coded status badges
- ✅ Professional table layout
- ✅ Modal dialogs for forms
- ✅ Loading states and error handling
- ✅ Smooth animations

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB Atlas** account - [Sign up](https://www.mongodb.com/cloud/atlas)
- **npm** or **yarn**

### Installation Steps

#### 1️⃣ Install Backend Dependencies
```bash
cd backend
npm install
```

#### 2️⃣ Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

#### 3️⃣ Seed Database with Sample Data
```bash
cd ../backend
node scripts/seedAdmin.js
```

This will create:
- 1 Admin user
- 5 Sample users with different roles

#### 4️⃣ Start Backend Server (Terminal 1)
```bash
cd backend
npm start
```

You should see:
```
Server is running on port 5000
MongoDB Connected: ...
```

#### 5️⃣ Start Frontend Server (Terminal 2)
```bash
cd frontend
npm start
```

Browser will automatically open at: **http://localhost:3000**

---

## 🔑 Admin Credentials

### Default Admin Account
```
Email:    admin@example.com
Password: admin123
```

### Sample User Accounts
```
1. michael@example.com  / password123  (Admin - Active)
2. paula@example.com    / password123  (Publisher - Active)
3. antonio@example.com  / password123  (Publisher - Suspended)
4. mary@example.com     / password123  (Reviewer - Active)
5. martin@example.com   / password123  (Moderator - Inactive)
```

---

## 👤 User Management

### As Admin, You Can:

#### ✅ Create New Users
1. Login as admin
2. Click **"Add New User"** button
3. Fill in the form:
   - Full Name
   - Date of Birth
   - Email Address
   - Password
   - Role (Admin/Publisher/Reviewer/Moderator)
   - Status (Active/Inactive/Suspended)
4. Click **"Create"**

#### ✅ Edit User Details
1. Click the **⚙️ (Settings)** icon next to any user
2. Update any field:
   - Name
   - Date of Birth
   - Email
   - **Change Role** (dropdown)
   - **Change Status** (dropdown)
3. Click **"Update"**

#### ✅ Delete Users
1. Click the **🗑️ (Trash)** icon next to any user
2. Confirm deletion
3. User will be permanently removed

#### ✅ Change User Roles
**Available Roles:**
- **Admin** - Full access (create, edit, delete users)
- **Publisher** - View users only
- **Reviewer** - View users only
- **Moderator** - View users only

**How to Change:**
1. Click edit icon on user
2. Select new role from dropdown
3. Click "Update"

#### ✅ Manage User Status
**Available Statuses:**
- **Active** 🟢 - User can login
- **Inactive** 🟡 - User cannot login
- **Suspended** 🔴 - User cannot login (admin action)

**How to Change:**
1. Click edit icon on user
2. Select new status from dropdown
3. Click "Update"

---

## 🛠️ Tech Stack

### Frontend
- **React** 18.2.0 - UI library
- **React Router** 6.20.1 - Navigation
- **Axios** 1.6.2 - HTTP client
- **CSS3** - Styling

### Backend
- **Node.js** 18+ - Runtime
- **Express** 4.18.2 - Web framework
- **MongoDB** - Database
- **Mongoose** 8.0.3 - ODM

### Security
- **JWT** 9.0.2 - Authentication
- **bcrypt** 2.4.3 - Password hashing

---

## 📁 Project Structure

```
user-management-system/
│
├── backend/                    # Backend Application
│   ├── config/
│   │   └── database.js        # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Login, Register
│   │   └── userController.js  # CRUD operations
│   ├── middleware/
│   │   └── auth.js            # JWT verification
│   ├── models/
│   │   └── User.js            # User schema
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   └── userRoutes.js      # User endpoints
│   ├── scripts/
│   │   ├── seedAdmin.js       # Database seeding
│   │   └── addDateOfBirth.js  # Migration script
│   ├── utils/
│   │   └── generateToken.js   # JWT generation
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── server.js              # Entry point
│
├── frontend/                   # Frontend Application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js      # App header
│   │   │   ├── UserTable.js   # User list table
│   │   │   ├── UserModal.js   # Create/Edit modal
│   │   │   ├── Pagination.js  # Page controls
│   │   │   └── PrivateRoute.js # Route protection
│   │   ├── pages/
│   │   │   ├── Login.js       # Login page
│   │   │   ├── Register.js    # Registration page
│   │   │   └── Dashboard.js   # Main dashboard
│   │   ├── services/
│   │   │   ├── api.js         # Axios config
│   │   │   ├── authService.js # Auth API calls
│   │   │   └── userService.js # User API calls
│   │   ├── styles/            # CSS files
│   │   ├── App.js
│   │   └── index.js
│   ├── .env
│   └── package.json
│
├── README.md                   # This file
├── START_HERE.md              # Quick start guide
├── SETUP.md                   # Detailed setup
└── [Other documentation files]
```

---

## 🔌 API Endpoints

### Authentication (Public)
```http
POST   /api/auth/register      # Register new user
POST   /api/auth/login         # Login user
GET    /api/auth/me            # Get current user (requires auth)
```

### Users (Protected - Requires Authentication)
```http
GET    /api/users              # Get all users (paginated)
GET    /api/users/:id          # Get single user
POST   /api/users              # Create user (Admin only)
PUT    /api/users/:id          # Update user (Admin only)
DELETE /api/users/:id          # Delete user (Admin only)
```

### Example API Call
```javascript
// Login
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}

// Get Users (with token)
GET http://localhost:5000/api/users?page=1&limit=10
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| **[START_HERE.md](START_HERE.md)** | ⭐ Quick 5-minute setup guide |
| **[SETUP.md](SETUP.md)** | Detailed installation instructions |
| **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** | Complete API reference |
| **[TESTING_GUIDE.md](TESTING_GUIDE.md)** | Testing procedures |
| **[DEPLOYMENT.md](DEPLOYMENT.md)** | Production deployment guide |
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | System architecture diagrams |
| **[STRUCTURE.md](STRUCTURE.md)** | Project structure details |
| **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** | Quick commands & tips |
| **[REGISTRATION_FEATURE.md](REGISTRATION_FEATURE.md)** | Registration feature docs |
| **[UPGRADE_GUIDE.md](UPGRADE_GUIDE.md)** | Version upgrade guide |

---

## 🎯 User Roles & Permissions

| Role | View Users | Create Users | Edit Users | Delete Users | Change Roles |
|------|-----------|--------------|------------|--------------|--------------|
| **Admin** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Publisher** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Reviewer** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Moderator** | ✅ | ❌ | ❌ | ❌ | ❌ |

---

## 🎨 Features Showcase

### Registration Page
- User-friendly registration form
- Date of birth picker
- Password confirmation
- Real-time validation
- Link to login page

### Login Page
- Clean, modern design
- Email and password fields
- Remember me option
- Forgot password link
- Link to registration

### Dashboard
- User table with all details
- Search and filter (coming soon)
- Pagination controls
- Edit and delete actions
- Add new user button (Admin)
- Color-coded status badges

---

## 🔐 Security Features

- ✅ **Password Hashing** - bcrypt with 10 salt rounds
- ✅ **JWT Tokens** - 30-day expiration
- ✅ **Protected Routes** - Frontend route guards
- ✅ **Protected APIs** - Backend middleware
- ✅ **Role Authorization** - Admin-only endpoints
- ✅ **Status Checks** - Inactive users can't login
- ✅ **Input Validation** - Frontend and backend
- ✅ **CORS Configuration** - Secure cross-origin requests

---

## 🧪 Testing

### Quick Test
```bash
# 1. Start both servers
# 2. Open http://localhost:3000
# 3. Login with admin credentials
# 4. Try these actions:
```

✅ Create a new user
✅ Edit user details
✅ Change user role
✅ Change user status
✅ Delete a user
✅ Test pagination
✅ Logout and login again

---

## 🚀 Deployment

### Environment Variables

**Backend (.env)**
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=production
```

**Frontend (.env)**
```env
REACT_APP_API_URL=https://your-backend-url.com/api
```

### Deploy to Heroku
```bash
# Backend
cd backend
heroku create your-app-backend
git push heroku master

# Frontend
cd frontend
heroku create your-app-frontend
git push heroku master
```

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for detailed instructions.

---

## 📞 Support & Help

### Common Issues

**Can't login?**
- Check if backend is running
- Verify MongoDB connection
- Run seed script again

**Users not showing?**
- Check browser console
- Verify API URL in frontend .env
- Check network tab in DevTools

**Edit/Delete not working?**
- Make sure you're logged in as Admin
- Check token is valid
- Verify backend authorization

### Getting Help
1. Check [QUICK_REFERENCE.md](QUICK_REFERENCE.md)
2. Review [TESTING_GUIDE.md](TESTING_GUIDE.md)
3. See [TROUBLESHOOTING](SETUP.md#troubleshooting)

---

## 📝 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- Design specifications provided
- MERN stack community
- MongoDB Atlas
- All open-source contributors

---

## ⭐ Star This Project

If you find this project useful, please consider giving it a star!

---

**Built with ❤️ using the MERN Stack**

**Version:** 1.1.0 | **Status:** ✅ Production Ready | **Last Updated:** 2024

---

## 📧 Contact

For questions or support, please refer to the documentation files or create an issue.

**Happy Coding! 🚀**
