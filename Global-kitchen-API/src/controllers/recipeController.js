const recipeService = require("../services/recipeService");

// GET /recipes - Get all recipes (with optional category filter)
const getAllRecipes = async (req, res, next) => {
  try {
    const { category } = req.query;
    const recipes = await recipeService.getAllRecipes(category);

    res.status(200).json({
      success: true,
      count: recipes.length,
      data: recipes,
    });
  } catch (error) {
    next(error); // ← Make sure 'next' is in the parameters above
  }
};

// GET /recipes/:id - Get single recipe
const getRecipeById = async (req, res, next) => {
  // ← Added 'next' here
  try {
    const recipe = await recipeService.getRecipeById(req.params.id);

    res.status(200).json({
      success: true,
      data: recipe,
    });
  } catch (error) {
    next(error);
  }
};

// POST /recipes - Create new recipe
const createRecipe = async (req, res, next) => {
  // ← Added 'next' here
  try {
    const recipe = await recipeService.createRecipe(req.body);

    res.status(201).json({
      success: true,
      message: "Recipe created successfully",
      data: recipe,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /recipes/:id - Update specific fields
const updateRecipe = async (req, res, next) => {
  // ← Added 'next' here
  try {
    const recipe = await recipeService.updateRecipe(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "Recipe updated successfully",
      data: recipe,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /recipes/:id - Delete recipe
const deleteRecipe = async (req, res, next) => {
  // ← Added 'next' here
  try {
    const result = await recipeService.deleteRecipe(req.params.id);

    res.status(200).json({
      success: true,
      message: result.message,
      data: result.deletedRecipe,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};
