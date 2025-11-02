# User Dashboard

A modern, responsive User Dashboard built with React, TypeScript, and Tailwind CSS. This application allows you to view, search, and manage users fetched from the JSONPlaceholder API, with the ability to add and remove users locally.

## Features

- **User List Page**
  - Fetch and display users from JSONPlaceholder API
  - Loading states with skeleton components
  - Client-side search by name or email
  - Add new users locally (stored in localStorage)
  - Delete local users
  - Fully responsive design (mobile + desktop)

- **User Details Page**
  - View comprehensive user information
  - Displays name, email, phone, address, and company details
  - Navigation with back button
  - Handles both API and local users

- **Theme Toggle**
  - Light and dark mode support
  - Theme preference persisted in localStorage

- **Bonus Features**
  - Form validation with React Hook Form + Yup
  - Smooth animations with Framer Motion
  - localStorage persistence for theme and local users
  - Optimized code structure with custom hooks and component organization

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **TanStack Query (React Query)** - Server state management
- **React Router** - Navigation
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Framer Motion** - Animations
- **Vite** - Build tool

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd user-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Modal.tsx
│   ├── ThemeToggle.tsx
│   ├── UserCard.tsx
│   ├── UserForm.tsx
│   ├── UserSkeleton.tsx
│   └── Layout.tsx
├── context/            # React contexts
│   └── ThemeContext.tsx
├── hooks/              # Custom React hooks
│   ├── useUsers.ts
│   └── useLocalUsers.ts
├── pages/              # Page components
│   ├── UserList.tsx
│   └── UserDetails.tsx
├── types/              # TypeScript types
│   └── index.ts
├── utils/              # Utility functions
│   └── localStorage.ts
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Features in Detail

### User Management

- **View Users**: Displays users fetched from JSONPlaceholder API
- **Search**: Real-time search filtering by name or email
- **Add User**: Create new users with validated form (stored locally)
- **Delete User**: Remove locally added users

### Theme System

- Toggle between light and dark themes
- Theme preference automatically saved and restored

### Performance Optimizations

- React Query for efficient data fetching and caching
- Memoized filtered results
- Optimized re-renders with proper React hooks
- Code splitting with component-based architecture

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## API

This application uses the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API:

- Get all users: `GET https://jsonplaceholder.typicode.com/users`
- Get single user: `GET https://jsonplaceholder.typicode.com/users/{id}`

## License

MIT
