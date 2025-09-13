const mongoose = require('mongoose')
const recipes = require('./recipeSchema')

const downloadSchema = new mongoose.Schema({
    recipeId: {
        type: String,
        required: true
    },
    recipeName: {
        type: String,
        required: true
    },
    recipeCuisine: {
        type: String,
        required: true
    },
    count: {
        type: Number,
        required: true
    },
})
const downloads = mongoose.model("downloadS", downloadSchema)
module.exports = downloads