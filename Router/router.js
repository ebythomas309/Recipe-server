const express = require('express');
const recipeController = require('../Controller/recipeController');
const testimononyController = require('../Controller/testimonyController');
const router = new express.Router();
const userController = require('../Controller/userController');
const savedRecipeController = require('../Controller/saveRecipeController');
const downloadController = require("../Controller/downloadController");
const jwtMiddleware = require('../Middleware/jwtMiddileware');

// ================== Recipes ==================

// Get all recipes
router.get('/all-recipes', recipeController.getAllRecipes);

// Get a single recipe by ID
router.get('/recipe/:id/view', jwtMiddleware, recipeController.getARecipe);

// Get related recipes
router.get('/related-recipe', jwtMiddleware, recipeController.getRelatedRecipes);

// Add recipe
router.post('/add-recipe', jwtMiddleware, recipeController.addRecipeController);

// Edit recipe ✅ (newly added)
router.put('/recipe/:id/edit', jwtMiddleware, recipeController.editRecipeController);

// Delete recipe
router.delete('/recipe/:id/delete', jwtMiddleware, recipeController.removeRecipeController);

// ================== Saved Recipes ==================

// Save a recipe
router.post('/recipe/save', jwtMiddleware, savedRecipeController.savedRecipeController);

// Delete saved recipe
router.delete('/save-recipe/:id/remove', jwtMiddleware, savedRecipeController.removeSaveRecipeController);

// Get all saved recipes
router.get('/all-saved/recipe', jwtMiddleware, savedRecipeController.getSavedRecipeController);

// Edit a saved recipe
router.put('/save-recipe/:id/edit', jwtMiddleware, savedRecipeController.editSavedRecipeController);

// Get single saved recipe (for pre-filling edit form)
router.get('/save-recipe/:id', jwtMiddleware, savedRecipeController.getSingleSavedRecipeController);

// ================== Downloads ==================

// Download recipe
router.post('/recipe/:recipeId/downloads', jwtMiddleware, downloadController.addDownloadSController);

// Get all downloads
router.get('/recipe/downloads', jwtMiddleware, downloadController.getDownloadController);

// ================== Users ==================

// Register
router.post('/register', userController.registerController);

// Login
router.post('/login', userController.loginController);

// Get all users
router.get('/all-users', jwtMiddleware, userController.getAllUsers);

// ================== Testimonials ==================

// Add testimony
router.post('/add-testimony', testimononyController.addtestimonyController);

// Get all requests
router.get('/all-testimonials', jwtMiddleware, testimononyController.getTestimonyControlller);

// Update testimony request
router.get('/testimonials/:id/update', jwtMiddleware, testimononyController.updateTestimonyController);

// Get all approved testimonials
router.get('/all-approved-testimonials', testimononyController.getApprovedTestimony);

module.exports = router;
