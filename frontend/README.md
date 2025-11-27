# Academic ERP - Frontend

Modern React frontend for the Academic ERP course selection system.

## 🚀 Features

- **Student Dashboard**: Browse and select courses with prerequisite checking
- **Admin Dashboard**: Create students, professors, and courses
- **OAuth Authentication**: Login with Google or use mock login for development
- **Modern UI**: Premium design with gradients, animations, and responsive layouts
- **API Integration**: Seamless communication with Spring Boot backend

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Custom design system with modern aesthetics

## 📦 Installation

```bash
# Install dependencies
npm install
```

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

The application will start at `http://localhost:5174`

### Production Build

```bash
npm run build
npm run preview
```

## 🔧 Configuration

### Backend Connection

The frontend is configured to proxy API requests to the Spring Boot backend running on `http://localhost:8080`. This is configured in `vite.config.js`.

### CORS

The backend must have CORS enabled for `http://localhost:5174`. This is already configured in the Spring Boot `SecurityConfig.java`.

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable components
│   │   ├── Alert.jsx
│   │   ├── CourseCard.jsx
│   │   └── Navbar.jsx
│   ├── pages/            # Page components
│   │   ├── Login.jsx
│   │   ├── StudentDashboard.jsx
│   │   └── AdminDashboard.jsx
│   ├── services/         # API services
│   │   └── api.js
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

## 🎨 Design System

The application uses a custom CSS design system with:

- **Color Palette**: Modern gradients with primary, secondary, success, warning, and danger colors
- **Typography**: Inter font family with responsive sizing
- **Components**: Buttons, cards, forms, alerts with consistent styling
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-first design with breakpoints

## 🔐 Authentication

### Google OAuth
Click "Sign in with Google" to authenticate using your Google account.

### Mock Login (Development)
Click "Dev Login (Mock)" for quick testing without OAuth setup.

## 📝 Usage

### Student Flow
1. Login using Google or mock login
2. View available courses on the dashboard
3. Select 4-6 courses (prerequisites are automatically checked)
4. Submit your selection

### Admin Flow
1. Navigate to `/admin`
2. Create students, professors, or courses using the forms
3. All data is immediately saved to the backend

## 🔗 API Endpoints

The frontend communicates with these backend endpoints:

- `GET /api/courses` - Get all courses
- `GET /api/courses/selection` - Get current selection
- `POST /api/courses/selection` - Submit course selection
- `GET /api/courses/me` - Get current user
- `GET /api/student/completed` - Get completed courses
- `POST /api/admin/students` - Create student
- `POST /api/admin/professors` - Create professor
- `POST /api/admin/courses` - Create course
- `GET /api/login/mock` - Mock login
- `GET /logout` - Logout

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure the Spring Boot backend is running on `http://localhost:8080`
- Check that CORS is properly configured in `SecurityConfig.java`

### Build Errors
- Delete `node_modules` and run `npm install` again
- Clear Vite cache: `rm -rf node_modules/.vite`

## 📄 License

This project is part of the Academic ERP system.
