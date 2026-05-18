const Recipe = require("../models/Recipe");

// Get all recipes with optional category filter
const getAllRecipes = async (category) => {
  let query = {};

  // Apply category filter if provided
  if (category) {
    query.category = category;
  }

  const recipes = await Recipe.find(query).sort({ createdAt: -1 }); // Newest first
  return recipes;
};

// Get single recipe by ID
const getRecipeById = async (id) => {
  const recipe = await Recipe.findById(id);

  if (!recipe) {
    const error = new Error("Recipe not found");
    error.statusCode = 404;
    throw error;
  }

  return recipe;
};

// Create a new recipe
const createRecipe = async (recipeData) => {
  // Validate cooking time is positive number (business logic)
  if (recipeData.cookingTime && recipeData.cookingTime <= 0) {
    const error = new Error("Cooking time must be a positive number");
    error.statusCode = 400;
    throw error;
  }

  // Additional business validation
  if (recipeData.servings && recipeData.servings <= 0) {
    const error = new Error("Servings must be a positive number");
    error.statusCode = 400;
    throw error;
  }

  const recipe = await Recipe.create(recipeData);
  return recipe;
};

// Update specific fields of a recipe (PATCH)
const updateRecipe = async (id, updateData) => {
  // Validate that update data was provided
  if (!updateData || Object.keys(updateData).length === 0) {
    const error = new Error("No update data provided");
    error.statusCode = 400;
    throw error;
  }

  // Check if recipe exists
  const existingRecipe = await Recipe.findById(id);
  if (!existingRecipe) {
    const error = new Error("Recipe not found");
    error.statusCode = 404;
    throw error;
  }

  // Validate cooking time if being updated
  if (updateData.cookingTime !== undefined && updateData.cookingTime <= 0) {
    const error = new Error("Cooking time must be a positive number");
    error.statusCode = 400;
    throw error;
  }

  // Update only the fields provided (PATCH behavior)
  const updatedRecipe = await Recipe.findByIdAndUpdate(
    id,
    { $set: updateData },
    {
      new: true, // Return the updated document
      runValidators: true, // Run schema validation on update
    },
  );

  return updatedRecipe;
};

// Delete a recipe
const deleteRecipe = async (id) => {
  const recipe = await Recipe.findByIdAndDelete(id);

  if (!recipe) {
    const error = new Error("Recipe not found");
    error.statusCode = 404;
    throw error;
  }

  return { message: "Recipe deleted successfully", deletedRecipe: recipe };
};

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};
