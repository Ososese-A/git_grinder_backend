const express = require("express")
const githubPassport = require('../configs/oauth_strategies/github.strategy.config')
const googlePassport = require('../configs/oauth_strategies/google.strategy.config')
const { generateToken } = require("../utility/auth.token.utility")
const { logToConsole } = require("../utility/sample.utility")
const { onboarding, confirmEmail, sendEmail } = require("../controllers/oauth.controller")
const authMiddleware = require("../middleware/auth.middleware")

const router = express.Router()

router.get("/github", githubPassport.authenticate("github", {scope: ["user:email", "read:user", "repo"]}))

router.get("/github/callback",
    githubPassport.authenticate("github", {session: false, failureRedirect: "/home"}),
    (req, res) => {
        const token = generateToken(req.user._id)
        res.setHeader("Authorization", `Bearer ${token}`);
        // res.redirect(`/dashboard?token=${token}`)
        res.json({ user: req.user });
    }
)

router.get("/confirmEmail/send", authMiddleware, sendEmail)

router.get("/confirmEmail/confirm", confirmEmail)

router.post("/onboarding/:section", authMiddleware, onboarding)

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