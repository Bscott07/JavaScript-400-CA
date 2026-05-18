const mongoose = require("mongoose");

// Define the recipe schema
const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Recipe title is required"],
      trim: true, // Removes whitespace from both ends
      minlength: [3, "Title must be at least 3 characters long"],
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: [
          "Breakfast",
          "Lunch",
          "Dinner",
          "Dessert",
          "Appetizer",
          "Snack",
          "Beverage",
        ],
        message: "{VALUE} is not a valid category",
      },
    },
    ingredients: {
      type: [String], // Array of strings
      required: [true, "Ingredients are required"],
      validate: {
        validator: function (ingredients) {
          return ingredients.length > 0;
        },
        message: "At least one ingredient is required",
      },
    },
    instructions: {
      type: String,
      required: [true, "Instructions are required"],
      minlength: [10, "Instructions must be at least 10 characters long"],
    },
    cookingTime: {
      type: Number, // In minutes
      required: [true, "Cooking time is required"],
      min: [1, "Cooking time must be at least 1 minute"],
      max: [1440, "Cooking time cannot exceed 24 hours (1440 minutes)"],
    },
    servings: {
      type: Number,
      required: [true, "Number of servings is required"],
      min: [1, "Servings must be at least 1"],
      max: [50, "Servings cannot exceed 50"],
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
    createdAt: {
      type: Date,
      default: Date.now,
      immutable: true, // Can't be changed once set
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  },
);

// Create an index on category for faster lookups (optimization)
recipeSchema.index({ category: 1 });

// Create an index on title for search optimization
recipeSchema.index({ title: "text" });

// Mongoose timestamps already manage updatedAt automatically.
// Create and export the model
const Recipe = mongoose.model("Recipe", recipeSchema);

module.exports = Recipe;
