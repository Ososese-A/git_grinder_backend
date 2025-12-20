const express = require("express")
const githubPassport = require('../configs/oauth_strategies/github.strategy.config')
const googlePassport = require('../configs/oauth_strategies/google.strategy.config')
const { generateToken } = require("../utility/auth.token.utility")
const { logToConsole } = require("../utility/sample.utility")
const { onboarding, confirmEmail, sendEmail, logout, grinderLogin, grinderLogout } = require("../controllers/oauth.controller")
const oauthMiddleware = require("../middleware/oauth.middleware")
const grinderLoginValidator = require("../models/validation/grinder.login.validation.schema")

const router = express.Router()

router.get("/github", githubPassport.authenticate("github", {scope: ["user:email", "read:user", "repo"]}))

router.get("/github/callback",
    githubPassport.authenticate("github", {session: false, failureRedirect: "/home"}),
    (req, res) => {
        const token = generateToken(req.user._id)
        // res.setHeader("Authorization", `Bearer ${token}`);
        // res.json({ user: req.user });

        // res.redirect(`${process.env.FRONTEND_URL}?token=${token}`)

        res.cookie("jwt", token, {
            httpOnly: true,
            secure: process.env.COOKIE_SECURE,
            sameSite: "strict"
        })
        
        res.redirect(`${process.env.FRONTEND_URL}`)
    }
)

router.get("/confirmEmail/send", oauthMiddleware, sendEmail)

router.get("/confirmEmail/confirm", confirmEmail)

router.post("/onboarding/:section", oauthMiddleware, onboarding)

router.get("/google", googlePassport.authenticate("google", {scope: ["profile", "email"]}))

router.get("/google/callback", 
    googlePassport.authenticate("google", {session: false, failureRedirect: "/home"}),
    (req, res) => {
        const token = generateToken(req.user._id)
        logToConsole("oauth google route", req.user)
        res.redirect(`${process.env.FRONTEND_URL}?token=${token}`)
    }
)

router.post("/logout", oauthMiddleware, logout)

// based on this we need to create a new grinder middleware to make sure that we do not expose the jwt so we will use emails for the requests then we will confirm the validity of the email and the token in the middle ware then go to the route to do what needs to be done
// OR we just use the jwt for now
router.post("/grinder/login", grinderLoginValidator, grinderLogin)

//remember to add in the grinder auth middle ware here after you make it
router.post("/grinder/logout", grinderLogout)

module.exports = router