const testimonials = require('../Model/testiMonySchema');


exports.addtestimonyController=async(req,res)=>{
    console.log("inside testimony controller");
    const{name,email,message}=req.body

    try {
        const newMessage= new testimonials({
            name,email,message
        })
        await newMessage.save()
        res.status(200).json(newMessage)
    } catch (err) {
        res.status(401).json(err)
    }
    
}

exports.getTestimonyControlller=async(req,res)=>{
    console.log("inside getTestimony Function");
    try {
        const allRequest = await testimonials.find()
        res.status(200).json(allRequest)
    } catch (err) {
        res.status(401).json(err)
    }
    
}

exports.updateTestimonyController=async(req,res)=>{
    console.log("inside update testimony function");

    //id=req.params
    const {id}=req.params
    // status = approved or rejected
    const status=req.query.status

    try {
        const existinTestimony=await testimonials.findById({_id:id})
        existinTestimony.status=status
        await existinTestimony.save()
        res.status(200).json(existinTestimony)
    } catch (err) {
        res.status(401).json(err)        
    }
    
}

exports.getApprovedTestimony=async(req,res)=>{
    console.log("inside getApprovedTestimony Function");
    try {
        const allApprovedRequest = await testimonials.find({status:'approved'})
        res.status(200).json(allApprovedRequest)
    } catch (err) {
        res.status(401).json(err)
    }
    
}