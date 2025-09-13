const savedRecipes = require('../Model/saveRecipeSchema')

//savedRecipeController

exports.savedRecipeController = async (req, res) => {
    console.log("inside saved recipe controller");

    const { id, name, cuisine, image } = req.body
    const userId = req.payload

    try {
        const existingRecipe = await savedRecipes.findOne({ recipeId: id })
        if (existingRecipe) {
            res.status(406).json("already exist.. add another one")
        } else {
            const newRecipe = new savedRecipes({
                recipeId: id, name, cuisine, image, userId
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    } catch (err) {
        res.status(401).json(err)
    }

}

//getSavedRecipeController

exports.getSavedRecipeController = async(req, res) => {
    console.log("inside get saved recipe function");
    const userId = req.payload

    try {
        const allSavedRecipe = await savedRecipes.find({userId})
        res.status(200).json(allSavedRecipe)

    } catch (err) {
        res.status(401).json(err)
    }

}

//removeSaveRecipeController

exports.removeSaveRecipeController=async(req,res)=>{
     console.log("inside remove saved recipe function");
     const {id}=req.params

     try {
        const removeRecipe = await savedRecipes.findByIdAndDelete({_id:id})
        res.status(200).json(removeRecipe)
     } catch (err) {
        res.status(401).json(err)
     }
}

// Edit/update saved recipe
exports.editSavedRecipeController = async (req, res) => { 
    const { id } = req.params;
    const userId = req.payload;
    const { name, cuisine, image } = req.body;

    if (!name && !cuisine && !image) {
        return res.status(400).json({ error: "At least one field required" });
    }

    try {
        const recipe = await savedRecipes.findOne({ _id: id, userId });
        if (!recipe) return res.status(404).json({ error: "Recipe not found" });

        // Update fields if provided
        if (name) recipe.name = name;
        if (cuisine) recipe.cuisine = cuisine;
        if (image) recipe.image = image;

        await recipe.save();
        return res.status(200).json({ message: "Recipe updated successfully", data: recipe });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// Get single saved recipe by ID (for pre-filling the edit form)
exports.getSingleSavedRecipeController = async (req, res) => {
    const { id } = req.params;
    const userId = req.payload;

    try {
        const recipe = await savedRecipes.findOne({ _id: id, userId });
        if (!recipe) return res.status(404).json({ error: "Recipe not found" });
        return res.status(200).json(recipe); // send recipe data for form
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};


