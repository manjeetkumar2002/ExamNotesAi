const {Schema} = require("mongoose")
const mongoose = require("mongoose")

const userSchema = new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    credits:{
        type:Number,
        default:50,
        min:0
    },
    isCreditAvailable:{
        type:Boolean,
        default:true
    },
    notes:{
        type:[Schema.Types.ObjectId],
        ref:"Notes",
        default:[]
    }
},{timestamps:true})

const User = new mongoose.model("User",userSchema)

module.exports =  User