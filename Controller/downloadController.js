const downloads=require('../Model/downloadRecipeSchema')

exports.addDownloadSController=async(req,res)=>{
    console.log("inside download function");

    const{recipeId}=req.params
    const{name,cuisine}=req.body
    

    try{
        const existingRecipe = await downloads.findOne({recipeId})
        
        if(existingRecipe){
            existingRecipe.count+=1
            await existingRecipe.save()
            res.status(200).json(existingRecipe)
        }else{
            const newRecipe = new downloads({
                recipeId,recipeName:name,recipeCuisine:cuisine,count:1
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }

    }catch(err){
        res.status(401).json(err)
    }
    
}

exports.getDownloadController=async(req,res)=>{
    console.log("inside get Download function");

    try {
        const allDownloads = await downloads.find()
        res.status(200).json(allDownloads)
        
    } catch (err){
        res.status(401).json(err)
    }    
    
    
}