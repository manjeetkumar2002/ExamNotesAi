const User = require("../models/user.models.js")
const  genToken = require("../utils/token.js")

const googleAuth = async(req,res)=>{
    try {
        const {name,email} = req.body
        let user =await  User.findOne({email})

        if(!user){
            user = await User.create({name,email})
        }
        let token = genToken(user._id);
        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        })
        res.status(200).json({user:user,message:"Login Succesfully"})
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"GoogleAuth Error "+error})
    }
}
const logout = async(req,res)=>{
    try {
        res.clearCookie("token")
        res.status(200).json("Logout Successfully")
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"GoogleAuth Error "+error})
    }
}


module.exports = {googleAuth,logout}