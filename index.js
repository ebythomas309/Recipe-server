//Loads .env file contents into process.env by default
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./Router/router')
require('./DB/connection')

const DishDelight= express()


DishDelight.use(cors())
DishDelight.use(express.json())
DishDelight.use(router)

const PORT = 4000 || process.env.PORT

DishDelight.listen(PORT,()=>{
    console.log(`Dish-Delight server started at PORT:${PORT} & Waiting for the client request...`);
    
})


DishDelight.get("/",(req,res)=>{
    res.status(200).send("<h1>Dish-Delight started Running successfully</h1>")
})
