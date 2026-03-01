// Import required dependencies
import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import mongoose from 'mongoose';
import chatRoutes from './routes/chat.js';

// Initialize Express app and set port
const app = express();
const port = 8080;

// Configure CORS: Allows frontend (localhost:5173) to communicate with backend
// CORS = Cross-Origin Resource Sharing, enables requests from different origins
app.use(cors({
    origin: 'http://localhost:5173', // Vite default port
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse incoming JSON requests
app.use(express.json());

// Mount API routes with /api prefix
app.use('/api', chatRoutes);

// Start server on specified port
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

// Database connection function
const connectDB = async () => {
    try {
        // Connect to MongoDB using connection string from .env file
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');
    } catch (err) {
        // Exit process if database connection fails
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
}

// Execute database connection
connectDB();
