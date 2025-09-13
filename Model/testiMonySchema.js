const mongoose = require('mongoose')

const testymonySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
     email:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    },
     status:{
        type:String,
        required:true,
        default:'pending'
    },

})

const testimonials = mongoose.model('testimonials',testymonySchema)
module.exports=testimonials