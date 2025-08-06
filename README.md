# MERN Stack Todo Application

A full-stack Todo application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## 🚀 Features

- ✅ Create, read, update, and delete todos
- 🎨 Modern React frontend with Tailwind CSS
- 🔧 RESTful API with Express.js backend
- 📊 MongoDB database for data persistence
- 🔐 Authentication and authorization middleware
- 📱 Responsive design
- ⚡ Fast development with Vite

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Babel** - JavaScript transpiler

## 📁 Project Structure

```
Todo/
├── todofrontend/          # React frontend application
│   ├── src/              # Source files
│   ├── public/           # Public assets
│   ├── Components/       # Reusable components
│   └── package.json      # Frontend dependencies
├── Todo_Backend/         # Express.js backend application
│   ├── Controllers/      # Route controllers
│   ├── Middleware/       # Custom middleware
│   ├── Model/           # Database models
│   ├── Routes/          # API routes
│   └── package.json     # Backend dependencies
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Todo
   ```

2. **Install Backend Dependencies**
   ```bash
   cd Todo_Backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../todofrontend
   npm install
   ```

4. **Environment Setup**
   - Create a `.env` file in the `Todo_Backend` directory
   - Add your environment variables:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   JWT_SECRET=your_jwt_secret
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd Todo_Backend
   npm start
   ```
   The backend server will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd todofrontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/todos` | Get all todos |
| POST   | `/api/todos` | Create a new todo |
| PUT    | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

## 🔧 Development

### Backend Development
```bash
cd Todo_Backend
npm run dev  # Run with nodemon for auto-restart
```

### Frontend Development
```bash
cd todofrontend
npm run dev  # Run Vite dev server
```

### Build for Production

**Frontend:**
```bash
cd todofrontend
npm run build
```

**Backend:**
```bash
cd Todo_Backend
npm run build  # If build script is available
```

## 🧪 Testing

Run tests for the frontend:
```bash
cd todofrontend
npm test
```

Run tests for the backend:
```bash
cd Todo_Backend
npm test
```

## 📦 Deployment

### Frontend Deployment
The frontend can be deployed to platforms like:
- Vercel
- Netlify
- GitHub Pages

### Backend Deployment
The backend can be deployed to platforms like:
- Heroku
- Railway
- DigitalOcean
- AWS

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Abdul Rasheed**

## 🙏 Acknowledgments

- Thanks to the MERN stack community
- Inspired by modern web development practices
