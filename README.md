# 🔧 Campus FixIt - Campus Issue Reporting System

A full-stack mobile application for reporting and managing campus maintenance issues. Students can report issues and track their status, while admins can manage, update, and resolve reported issues.

![Platform](https://img.shields.io/badge/Platform-React%20Native-blue)
![Backend](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green)
![Database](https://img.shields.io/badge/Database-MongoDB-brightgreen)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [Architecture](#-architecture)

## ✨ Features

### Student Features
- 👤 User registration and authentication
- 📝 Create issues with title, description, category, and optional photo
- 📂 Choose from 4 categories: Electrical, Water, Internet, Infrastructure
- 🎯 Set issue priority: Low, Medium, High, Critical
- 📍 Add location details for issues
- 📊 View all issues reported by them
- 🔄 Track issue status: Open → In Progress → Resolved
- 🔍 Filter issues by category and status

### Admin Features
- 📋 View all reported issues from all students
- ✏️ Update issue status
- 💬 Add remarks to issues
- 📊 Dashboard with issue statistics
- 🗂️ Filter and manage issues

## 🛠 Tech Stack

### Frontend
- **React Native** (Expo) - Cross-platform mobile development
- **React Navigation** - Stack and Tab navigation
- **Context API** - State management
- **AsyncStorage** - Persistent local storage
- **Axios** - HTTP client
- **Expo Image Picker** - Image selection and camera

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Multer** - File upload handling
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## 📁 Project Structure

```
campus-fixit/
├── backend/
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   └── issueController.js # Issue CRUD logic
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   ├── upload.js          # File upload config
│   │   └── errorHandler.js    # Error handling
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Issue.js           # Issue schema
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   └── issueRoutes.js     # Issue endpoints
│   ├── scripts/
│   │   └── seedAdmin.js       # Admin user seeder
│   ├── uploads/               # Uploaded images
│   ├── package.json
│   └── server.js              # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── config.js      # Axios configuration
│   │   │   ├── authApi.js     # Auth API calls
│   │   │   └── issueApi.js    # Issue API calls
│   │   ├── components/
│   │   │   ├── Button.js
│   │   │   ├── Input.js
│   │   │   ├── IssueCard.js
│   │   │   ├── FilterChip.js
│   │   │   ├── CategoryPicker.js
│   │   │   ├── PriorityPicker.js
│   │   │   ├── EmptyState.js
│   │   │   └── LoadingSpinner.js
│   │   ├── context/
│   │   │   ├── AuthContext.js  # Authentication state
│   │   │   └── IssueContext.js # Issues state
│   │   ├── navigation/
│   │   │   └── AppNavigator.js # Navigation config
│   │   ├── screens/
│   │   │   ├── LoginScreen.js
│   │   │   ├── RegisterScreen.js
│   │   │   ├── HomeScreen.js
│   │   │   ├── CreateIssueScreen.js
│   │   │   ├── IssueDetailScreen.js
│   │   │   ├── ProfileScreen.js
│   │   │   └── AdminDashboardScreen.js
│   │   └── utils/
│   │       ├── theme.js       # Colors, fonts, sizes
│   │       └── constants.js   # App constants
│   ├── assets/
│   ├── App.js
│   ├── app.json
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on the example below:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/campus-fixit
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   MAX_FILE_SIZE=5242880
   ```

4. Start MongoDB (if using local):
   ```bash
   mongod
   ```

5. Seed an admin user (optional):
   ```bash
   node scripts/seedAdmin.js
   ```
   Default admin credentials:
   - Email: `admin@campus.edu`
   - Password: `admin123`

6. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update the API URL in `src/api/config.js`:
   ```javascript
   // For Android Emulator
   const API_BASE_URL = 'http://10.0.2.2:5000/api';
   
   // For iOS Simulator
   const API_BASE_URL = 'http://localhost:5000/api';
   
   // For Physical Device (use your computer's IP)
   const API_BASE_URL = 'http://192.168.x.x:5000/api';
   ```

4. Start the Expo development server:
   ```bash
   npx expo start
   ```

5. Scan the QR code with Expo Go (Android) or Camera (iOS)

## 🔐 Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/campus-fixit` |
| `JWT_SECRET` | JWT signing secret | `your_secret_key` |
| `JWT_EXPIRE` | Token expiration | `7d` |
| `MAX_FILE_SIZE` | Max upload size in bytes | `5242880` |

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "studentId": "STU001",
  "department": "Computer Science"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /auth/me
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "department": "Information Technology"
}
```

### Issue Endpoints

#### Create Issue
```http
POST /issues
Authorization: Bearer <token>
Content-Type: multipart/form-data

title: "Broken AC in Room 101"
description: "The air conditioning unit is not working..."
category: "Electrical"
location: "Building A, Room 101"
priority: "High"
image: <file>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Broken AC in Room 101",
    "description": "...",
    "category": "Electrical",
    "status": "Open",
    "priority": "High",
    "image": "/uploads/issue-123456.jpg",
    "reportedBy": {...},
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

#### Get All Issues
```http
GET /issues?status=Open&category=Electrical&page=1&limit=10
Authorization: Bearer <token>
```

**Query Parameters:**
| Parameter | Description | Values |
|-----------|-------------|--------|
| `status` | Filter by status | `Open`, `In Progress`, `Resolved` |
| `category` | Filter by category | `Electrical`, `Water`, `Internet`, `Infrastructure` |
| `priority` | Filter by priority | `Low`, `Medium`, `High`, `Critical` |
| `page` | Page number | Number |
| `limit` | Items per page | Number |

#### Get Single Issue
```http
GET /issues/:id
Authorization: Bearer <token>
```

#### Update Issue (Owner only, Open status)
```http
PUT /issues/:id
Authorization: Bearer <token>
Content-Type: multipart/form-data

title: "Updated title"
description: "Updated description"
```

#### Delete Issue
```http
DELETE /issues/:id
Authorization: Bearer <token>
```

#### Update Issue Status (Admin only)
```http
PUT /issues/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "In Progress"
}
```

#### Add Remark (Admin only)
```http
POST /issues/:id/remarks
Authorization: Bearer <token>
Content-Type: application/json

{
  "text": "We have assigned a technician to look into this issue."
}
```

#### Get Statistics (Admin only)
```http
GET /issues/stats
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "overview": {
      "total": 25,
      "open": 10,
      "inProgress": 8,
      "resolved": 7
    },
    "byCategory": [
      { "_id": "Electrical", "count": 8 },
      { "_id": "Water", "count": 6 }
    ],
    "byPriority": [
      { "_id": "High", "count": 5 },
      { "_id": "Medium", "count": 12 }
    ]
  }
}
```

### Health Check
```http
GET /health
```

## 🏗 Architecture

### Data Flow
```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Mobile    │      │   Express   │      │   MongoDB   │
│   App (RN)  │ ───► │   Backend   │ ───► │   Database  │
└─────────────┘      └─────────────┘      └─────────────┘
       │                    │
       │                    │
       ▼                    ▼
┌─────────────┐      ┌─────────────┐
│   Context   │      │   Multer    │
│   API       │      │   Uploads   │
└─────────────┘      └─────────────┘
```

### State Management
- **AuthContext**: Manages user authentication state, login/logout, and token storage
- **IssueContext**: Manages issues CRUD operations, filters, and pagination

### Authentication Flow
1. User submits credentials
2. Backend validates and returns JWT
3. Token stored in AsyncStorage
4. Token attached to all API requests
5. Backend middleware validates token

## 🎨 UI/UX Features

- Dark theme with vibrant accents
- Category-specific color coding
- Status indicators with visual feedback
- Smooth navigation transitions
- Pull-to-refresh functionality
- Loading states and error handling
- Empty state illustrations
- Image preview and camera integration

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control (Student/Admin)
- Input validation and sanitization
- File type validation for uploads
- Protected API routes

## 📱 Testing the App

### Test Accounts
After running the seed script:

**Admin:**
- Email: `admin@campus.edu`
- Password: `admin123`

**Student:**
Register a new account through the app

### Sample Issue Data
```json
{
  "title": "Water Leakage in Library",
  "description": "There is water leaking from the ceiling near the reading section. It has been creating puddles on the floor which is dangerous.",
  "category": "Water",
  "location": "Main Library, 2nd Floor",
  "priority": "High"
}
```

## 🚧 Future Enhancements

- [ ] Push notifications for status updates
- [ ] Email notifications
- [ ] Issue assignment to specific staff
- [ ] Analytics dashboard
- [ ] Image compression
- [ ] Offline support

## 📄 License

This project is created as part of a Full-Stack React Native Major Assignment.

---

**Built with ❤️ using React Native and Node.js**

