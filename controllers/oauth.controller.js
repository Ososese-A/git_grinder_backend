const { validationResult, matchedData, body } = require('express-validator')
const Auth = require('../databases/db_nosql/models/auth.mongodb.model')
const { generateToken } = require('../utility/auth.token.utility')
const { sendConfirmationEmail, sendInviteEmail } = require('../services/emailer/auth.emailer.service')
const jwt = require("jsonwebtoken")
const { logToConsole } = require('../utility/sample.utility')
const {generatePassword} = require("../utility/generatePassword.utility")

//convert role from member to admin or other only by the admin
//login, logout, onboarding, signup with oAuth
const signup = async (profile, email, done) => {
    try {
        logToConsole("oauth controller signup", profile)
        user = await Auth.create({
            email: email,
            password: generatePassword(8),
            user: {
                username: profile.username,
                githubUsername: profile.username,
                githubProfile: profile.photos[0]?.value,
                gitId: profile.id,
            },
        })
    
        done(null, user)
    } catch (err) {
        logToConsole("oauth controller sign up", err.message)
        done(err)
    }
}

const sendEmail = async (req, res) => {
    const id = req.user.userId

    try {
        const user = await Auth.findById(id)
        if (!user) return res.status(404).json({ success: false, msg: "Email not found, User does not exist" })

        // change this later so that the port used and url are dynamic
        const url = "http://localhost:9000/api/v1/oauth/confirmEmail/confirm"
        const token = generateToken(user._id)

        await sendConfirmationEmail(user.email, token, url)

        res.status(200).json({ success: true, msg: "Confirmation Email sent!" })
    } catch (err) {
        logToConsole("oauth controller send email controller", err.message)
        res.status(500).json({success: false, error: err.message})
    }
}


// remember for the confirm email part we need a frontend to redirect to or the way for the user to go somewhere or do sth after the confirmation
const confirmEmail = async (req, res) => {
    const {token} = req.query

    try {
        jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
            if (err) return res.status(401).json({ success: false, msg: "Unauthorized, Reset token has expired."})
            
            const id = decoded.userId
            // logToConsole("oauth controller confirm email controller", id)
            const user = await Auth.findByIdAndUpdate(
                id,
                {
                    $set: {"user.confirmed": true},
                },
                {
                    new: true
                }
            )

            if (!user) {
                return res.status(404).json({ success: false, msg: "User not found, User does not exist" })
            }

            logToConsole("oauth controller confirm email controller", user)
            // res.status(200).json({success: true, user})
            res.redirect(process.env.ONBOARD_URL)
        })
    } catch (err) {
        logToConsole("oauth controller confirm email controller", err.message)
        res.status(500).json({success: false, error: err.message})
    }
}

const onboarding = async (req, res) => {
    const id = req.user.userId

    logToConsole("oauth controller onboarding controller data", req)

    try {
        const updates  = {}
        if (req.body.username !== undefined) updates["user.username"] = req.body.username
        if (req.body.specificRole !== undefined) updates["user.specificRole"] = req.body.specificRole
        if (req.body.invites !== undefined) updates["user.invited"] = req.body.invites
        if (req.body.usage !== undefined) updates["user.usage"] = req.body.usage
        if (req.body.grinderGoal !== undefined) updates["user.grinderGoal"] = req.body.grinderGoal

        // for this the front end needs to send it at once so that the data does not get replaced by null or empty values
        const user = await Auth.findByIdAndUpdate(
            id,
            { $set: updates },
            { new: true }
        )

        if (!user) return res.status(404).json({ success: false, msg: "User not found" })

        if (req.params.invites !== null) {
            req.body.invites.forEach(email => sendInviteEmail(email, user.email))
        }

        //rem to check for the invite list and then send the invite emails to them
        logToConsole("oauth controller onboarding controller", user)
        res.status(200).json({success: true, user})
    } catch (err) {
        logToConsole("oauth controller onboarding controller", err.message)
        res.status(500).json({success: false, error: err.message})
    }
}

const login = async (user, done) => {
    try {
        logToConsole("oauth controller login", user)
        done(null, user)
    } catch (err) {
        logToConsole("oauth controller login", err.message)
        done(err)
    }
}

const logout = (req, res) => {
    try {
        res.clearCookie("jwt", {
            httpOnly: true,
            secure: process.env.COOKIE_SECURE,
            sameSite: "strict"
        })

        logToConsole("oauth controller logout", "Loggout successful")
        res.status(200).json({success: true, msg: "Logout successful"})
    } catch (err) {
        logToConsole("oauth controller logout", err.message)
        res.status(500).json({success: false, error: err.message})
    }
}

const grinderLogin = async (req, res) => {
    const errors = validationResult(req)
    
    if (!errors.isEmpty()) return res.status(400).json({ success: false, msg: errors.array() })

    const data = matchedData(req)

    try {
        // create a token
        const user = await Auth.findOne(
            { email: data.email }
        )

        const token = generateToken(user._id)

        // save token to db 
        user.user.cliToken = token
        
        // mark user as logged in
        user.user.isCliActive = true

        // scrap prev password and generate a new one
        const newCliPassword = generatePassword(8)
        user.password = newCliPassword

        await user.save()

        logToConsole("oauth controller logout", "Login successful")
        res.status(200).json({success: true, msg: "Login successful", token})
    } catch (err) {
        logToConsole("oauth controller grinderLogin", err.message)
        res.status(500).json({success: false, error: err.message})
    }
}

const grinderLogout = (req, res) => {
    try {
        //do stuff
    } catch (err) {
        logToConsole("oauth controller grinderLogout", err.message)
        res.status(500).json({success: false, error: err.message})
    }
}

module.exports = {
    signup,
    sendEmail,
    confirmEmail,
    onboarding,
    grinderLogin,
    grinderLogout,
    login,
    logout
}