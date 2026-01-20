# Social App 🌐

A modern, feature-rich social media application built with React, featuring user authentication, post creation, commenting, and user profiles.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Contributing](#contributing)

## ✨ Features

- **User Authentication**: Secure login and registration with form validation
- **Post Management**: Create, edit, and delete posts with image support
- **Comments**: Add and view comments on posts
- **User Profiles**: View and manage user profiles with profile pictures
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- **Real-time Updates**: Instant feedback on user actions
- **Protected Routes**: Secure routing for authenticated users
- **Toast Notifications**: User-friendly notifications for actions

## 🛠️ Tech Stack

### Frontend Framework
- **React 19.1.0**: Latest React with modern hooks
- **Vite 7.0.4**: Fast build tool and dev server
- **React Router DOM 7.9.4**: Client-side routing

### UI & Styling
- **Tailwind CSS 4.1.16**: Utility-first CSS framework
- **HeroUI 2.8.5**: React component library
- **Framer Motion 12.23.24**: Animation library
- **React Icons 5.5.0**: Icon library
- **Font Awesome 7.1.0**: Additional icons

### Form & Validation
- **React Hook Form 7.65.0**: Efficient form handling
- **Zod 4.1.12**: TypeScript-first schema validation
- **@hookform/resolvers 5.2.2**: Form validation resolvers

### HTTP Client
- **Axios 1.13.0**: Promise-based HTTP client

### Development Tools
- **ESLint 9.30.1**: Code quality and consistency
- **Vite Plugin React**: React support for Vite

## 📁 Project Structure

```
src/
├── Pages/              # Page components
│   ├── Feed.jsx       # Main feed page
│   ├── Profile.jsx    # User profile page
│   ├── PostDetails.jsx # Individual post details
│   ├── LogIn.jsx      # Login page
│   ├── Register.jsx   # Registration page
│   └── NotFound.jsx   # 404 page
├── Component/         # Reusable components
│   ├── Post.jsx       # Post component
│   ├── Comment.jsx    # Comment component
│   ├── Navbar.jsx     # Navigation bar
│   └── Post/          # Post-related sub-components
│       ├── CardHeader.jsx
│       ├── CardBody.jsx
│       ├── CardFooter.jsx
│       ├── CardDropDown.jsx
│       ├── CreatePost.jsx
│       ├── ModalComponent.jsx
│       └── PostActions.jsx
├── Context/           # React Context for state management
│   └── AuthContextProvider.jsx
├── Hooks/             # Custom hooks
│   └── useDarkMode.jsx
├── LayOuts/           # Layout components
│   ├── AuthLayOut.jsx     # Layout for auth pages
│   └── MainLayOut.jsx     # Layout for main app
├── ProtectedRoute/    # Route protection
│   ├── ProtectedRoute.jsx
│   └── ProtectedAuthRoute.jsx
├── Schema/            # Validation schemas
│   ├── LogInSchema.jsx
│   └── RegisterSchema.jsx
├── Survices/          # API service calls
│   └── Survices.jsx
├── App.jsx            # Main app component with routing
├── main.jsx           # React entry point
└── index.css          # Global styles
```

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd social-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory with your API endpoints:
   ```
   VITE_API_URL=your_api_url_here
   ```

## 📦 Getting Started

### Development Server

Start the development server with hot module replacement:

```bash
npm run dev
```

The app will automatically open in your browser at `http://localhost:5173`

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Lint Code

Check code quality with ESLint:

```bash
npm run lint
```

## 🎯 Key Features Explained

### Authentication
- User registration with email validation
- Secure login with authentication tokens
- Protected routes that redirect unauthorized users
- Session persistence

### Post Management
- Create posts with optional images
- Edit existing posts
- Delete posts with confirmation
- View all posts in a feed
- Real-time post updates

### Comments
- Add comments to posts
- View comment threads
- Delete comments
- Formatted timestamps

### User Profiles
- View user profile information
- Upload and manage profile pictures
- View user's posts
- Profile customization

### Dark Mode
- Toggle between light and dark themes
- Persistent theme preference
- Smooth theme transitions

## 🏗️ Architecture

### State Management
- **React Context API**: Used for global authentication state
- **Local State**: Component-level state with `useState`

### Routing
- **React Router DOM**: Client-side routing
- **Protected Routes**: Wrapper components for route protection
- **Layout System**: Separate layouts for authenticated and public pages

### API Integration
- **Axios**: HTTP client for API calls
- **Service Layer**: Centralized API calls in `Survices.jsx`

### Form Validation
- **React Hook Form**: Efficient form state management
- **Zod**: Runtime schema validation
- **Custom Schemas**: Login and Register schemas

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 📞 Support

For support or questions, please create an issue in the repository.

