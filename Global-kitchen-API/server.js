require("dotenv").config(); // Load environment variables FIRST
const express = require("express");
const connectDB = require("./src/config/db");
const recipeRoutes = require("./src/routes/recipeRoutes");
const errorHandler = require("./src/middleware/errorHandler");

// Create Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Request logging middleware (useful for debugging)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.use("/recipes", recipeRoutes);

// Home route (just for testing)
app.get("/", (req, res) => {
  res.json({
    message: "🍳 Welcome to The Global Kitchen API",
    endpoints: {
      "GET /recipes": "Get all recipes (use ?category=Breakfast to filter)",
      "POST /recipes": "Create a new recipe",
      "GET /recipes/:id": "Get a specific recipe",
      "PATCH /recipes/:id": "Update specific recipe fields",
      "DELETE /recipes/:id": "Delete a recipe",
    },
  });
});

// Handle 404 routes (route not found)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.method} ${req.url} not found`,
  });
});

// Global error handler (must be last middleware)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API URL: http://localhost:${PORT}`);
  console.log(`📖 Recipes endpoint: http://localhost:${PORT}/recipes`);
});
