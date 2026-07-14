const mongoose = require("mongoose")
const main = async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("DB Connected")
    } catch (error) {
        console.log("DB Error : ",error)
    }
}

module.exports = main