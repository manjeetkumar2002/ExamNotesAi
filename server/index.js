const express = require("express")
require("dotenv").config()
const cookieParser = require("cookie-parser")
const cors = require("cors")
const authRouter = require("./routes/auth.routes")
const main = require("./config/db.js")

const PORT = process.env.PORT
const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))




app.use("/api/auth",authRouter)

const initailizeConnection = ()=>{
    app.listen(PORT,()=>{
        main()
        console.log("Listening at port :",PORT)
    })
}

initailizeConnection()