// ============================================
// IMPORT REQUIRED PACKAGES
// ============================================
import express from 'express';  // Web framework for creating the server
import cors from 'cors';         // Middleware to allow cross-origin requests
import dotenv from 'dotenv';     // Load environment variables from .env file

// ============================================
// LOAD ENVIRONMENT VARIABLES
// ============================================
// This reads variables from .env file (like API keys, ports, etc.)
dotenv.config();

// ============================================
// CREATE EXPRESS APPLICATION
// ============================================
const app = express();  // Initialize the Express app

// Get the port number from environment variables, or use 3001 as default
const PORT = process.env.PORT || 3001;

// ============================================
// CONFIGURE ALLOWED ORIGINS FOR CORS
// ============================================
// Define which websites are allowed to make requests to this backend
// This is a security feature to prevent unauthorized access
const allowedOrigins = [
  'http://localhost:5173',        // Local development frontend (Vite default)
  process.env.FRONTEND_URL        // Production frontend URL (from .env)
].filter(Boolean);  // Remove any undefined values

// ============================================
// SETUP MIDDLEWARE
// ============================================
// CORS Middleware: Controls which websites can access this API
app.use(cors({
  // Check if the request's origin is in our allowed list
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, Postman) or from allowed origins
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);  // Allow the request
    } else {
      callback(new Error('Not allowed by CORS'));  // Reject the request
    }
  },
  credentials: true  // Allow cookies and authentication headers
}));

// JSON Parser Middleware: Automatically parse JSON in request bodies
// This allows us to read req.body in our routes
app.use(express.json());

// ============================================
// API ROUTES
// ============================================

// Health Check Endpoint
// Purpose: Check if the server is running properly
// URL: GET http://localhost:3001/health
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok',                  // Server status
    message: 'AI Slides Backend'   // Server identification
  });
});

// ============================================
// START THE SERVER
// ============================================
// Listen for incoming requests on the specified port
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
