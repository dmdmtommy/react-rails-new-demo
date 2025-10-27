# React Rails Student Management Demo

A full-stack student management application built with React (TypeScript) frontend and Ruby on Rails backend.

## Project Structure

This project consists of two main parts:

- `react-rails-frontend`: React TypeScript frontend built with Vite
- `react-rails-backend`: Ruby on Rails API backend

## Features

- Student CRUD operations (Create, Read, Update, Delete)
- RESTful API with Rails
- Modern React frontend with TypeScript
- Responsive UI with Bootstrap

## Technologies Used

### Frontend
- React 19
- TypeScript
- Vite 7
- React Router 7
- Axios for API requests
- Bootstrap 5 for styling

### Backend
- Ruby 3.4.7
- Rails 7.0.4
- SQLite database
- Rack CORS for handling Cross-Origin Resource Sharing

## Setup and Installation

### Prerequisites
- Node.js (latest LTS version recommended)
- Ruby 3.4.7
- Rails 7.0.4

### Backend Setup
1. Navigate to the backend directory:
   ```
   cd react-rails-backend
   ```

2. Install dependencies:
   ```
   bundle install
   ```

3. Set up the database:
   ```
   rails db:create
   rails db:migrate
   ```

4. Start the Rails server:
   ```
   rails server -p 5000
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```
   cd react-rails-frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## API Endpoints

The backend provides the following API endpoints:

- `GET /api/v1/students` - Get all students
- `GET /api/v1/students/:id` - Get a specific student
- `POST /api/v1/students` - Create a new student
- `PUT /api/v1/students/:id` - Update a student
- `DELETE /api/v1/students/:id` - Delete a student

## Development

### Frontend Development
- Run `npm run dev` to start the development server
- Run `npm run build` to build for production
- Run `npm run lint` to lint the code

### Backend Development
- Run `rails server -p 5000` to start the development server
- Run `rails console` to access the Rails console


