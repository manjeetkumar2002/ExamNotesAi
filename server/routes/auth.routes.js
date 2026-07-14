const express = require("express")
const { googleAuth, logout } = require("../controllers/auth.controllers")
const authRouter = express.Router()

authRouter.post("/google",googleAuth)
authRouter.post("/logout",logout)

module.exports = authRouter