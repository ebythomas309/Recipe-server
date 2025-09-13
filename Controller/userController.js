const users = require('../Model/userSchema');
const user = require('../Model/userSchema');
const bCrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


exports.registerController = async (req, res) => {
    console.log("inside register function");

    const { username, email, password } = req.body

    try {
        const existingUser = await user.findOne({ email })

        if (existingUser) {
            res.status(406).json("user already exits")
        } else {
            const encryptedPassword = await bCrypt.hash(password, 10)
            const newUser = new users({
                username, email, password: encryptedPassword, profilePic: ""
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    } catch (err) {
        res.status(401).json(err)
    }

}


exports.loginController=async(req,res)=>{
    console.log("inside login function");
    const{email,password}=req.body

    try {
        const existingUser = await users.findOne({email})
        if(existingUser){
            const isMatch = await bCrypt.compare(password,existingUser.password)
            if(existingUser.password==password||isMatch){
                const token = jwt.sign({userId:existingUser._id},process.env.JWT_Secret)
                res.status(200).json({
                    user:existingUser,token
                })
            }else{
                res.status(406).json("invalid password")
            }
        }else{
            res.status(403).json("user no exist... please register")
        }
    } catch (err) {
        res.status(401).json(err)
    }
    
}

exports.getAllUsers=async(req,res)=>{
    console.log("Inside get all users controller");
    try {
        const allUsers= await users.find().skip(1)
        res.status(200).json(allUsers)
    } catch (err) {
        res.status(401).json(err)
    }
    
}