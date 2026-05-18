const express = require("express");
const router = express.Router();
const recipeController = require("../controllers/recipeController");

// Define routes with appropriate HTTP methods
router.get("/", recipeController.getAllRecipes); // GET /recipes
router.post("/", recipeController.createRecipe); // POST /recipes
router.get("/:id", recipeController.getRecipeById); // GET /recipes/:id
router.patch("/:id", recipeController.updateRecipe); // PATCH /recipes/:id
router.delete("/:id", recipeController.deleteRecipe); // DELETE /recipes/:id

module.exports = router;
