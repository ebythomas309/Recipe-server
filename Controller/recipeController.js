const recipes = require('../Model/recipeSchema')

// getAllRecipes

exports.getAllRecipes=async(req,res)=>{
    console.log("inside get all recipe function");

    try {
        const allRecipes = await recipes.find()
        res.status(200).json(allRecipes)
        
    } catch (err) {
        res.status(401).json(err)
    }
    
}


//getARecipe
exports.getARecipe = async (req, res) => {
    console.log("Inside get a recipe function");

    const {id} = req.params;

    try {
        const viewRecipe = await recipes.findOne({ _id: id });
        res.status(200).json(viewRecipe);

    } catch (err) {
        res.status(401).json(err);
    }
};

//getRelatedRecipes

exports.getRelatedRecipes=async(req,res)=>{
    console.log("inside related recipe function");
    const searchCuisine =req.query.cuisine

    const query={
        cuisine:{
            $regex:searchCuisine,$options:'i'
        }
    }

    try {
        const relatedRecipes = await recipes.find(query)
        res.status(200).json(relatedRecipes)
    } catch (err) {
        res.status(401).json(err)
    }
    
}

//addRecipeController

exports.addRecipeController=async(req,res)=>{
    console.log("inside add recipe function");

    const{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body

    try {

        const existingRecipe=await recipes.findOne({name})

        if(existingRecipe){
            res.status(406).json("recipe already exist...")

        }else{
            const newRecipe=new recipes({
                name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }


    } catch (err) {
        res.status(401).json(err)
    }
    
}

//removeRecipeController

exports.removeRecipeController=async(req,res)=>{
    console.log("inside remove recipe function");
    const {id}= req.params

    try {
        const removeRecipe = await recipes.findByIdAndDelete({_id:id})
        res.status(200).json(removeRecipe)
    } catch (err) {
        res.status(401).json(err)
    }
    
}

// update recipe// edit/update recipe
exports.editRecipeController = async (req, res) => {
    console.log("Inside edit recipe function");
    const { id } = req.params;

    try {
        const updatedRecipe = await recipes.findByIdAndUpdate(
            id,
            req.body,
            { new: true } // return updated document
        );

        if (!updatedRecipe) {
            return res.status(404).json({ error: "Recipe not found" });
        }

        res.status(200).json(updatedRecipe);
    } catch (err) {
        res.status(500).json(err);
    }
};




const savedRecipes = require('../Model/saveRecipeSchema');



     
