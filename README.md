# User Management App

A simple React application for managing users with CRUD operations.

## How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:5173
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## API Endpoints

The app uses JSONPlaceholder API:

- **GET** `https://jsonplaceholder.typicode.com/users` - Get all users
- **POST** `https://jsonplaceholder.typicode.com/users` - Create user  
- **PUT** `https://jsonplaceholder.typicode.com/users/:id` - Update user
- **DELETE** `https://jsonplaceholder.typicode.com/users/:id` - Delete user

## Features

- View users in a table
- Add new users
- Edit existing users  
- Delete users
- Search users by name/email
