const mongoose = require('mongoose')

const connectionString = process.env.connection_string

mongoose.connect(connectionString).then(res=>{
    console.log("Database Connected Successfully");
    
}).catch(err=>{
    console.log("database connection failed",err);
    
})