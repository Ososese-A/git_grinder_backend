const express = require("express")
const githubPassport = require('../configs/oauth_strategies/github.strategy.config')
const googlePassport = require('../configs/oauth_strategies/google.strategy.config')
const { generateToken } = require("../utility/auth.token.utility")
const { logToConsole } = require("../utility/sample.utility")

const router = express.Router()

router.get("/github", githubPassport.authenticate("github", {scope: ["user:email", "read:user", "repo"]}))

router.get("/github/callback",
    githubPassport.authenticate("github", {session: false, failureRedirect: "/home"}),
    (req, res) => {
        const token = generateToken(req.user._id)
        console.log("Git hub callback")
        console.log("Authenticated user:", req.user.email)
        res.redirect(`/dashboard?token=${token}`)
    }
)

router.get("/google", googlePassport.authenticate("google", {scope: ["profile", "email"]}))

router.get("/google/callback", 
    googlePassport.authenticate("google", {session: false, failureRedirect: "/home"}),
    (req, res) => {
        const token = generateToken(req.user._id)
        logToConsole("oauth google route", req.user)
        res.redirect(`/dashboard?token=${token}`)
    }
)

module.exports = router