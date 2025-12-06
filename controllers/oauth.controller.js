const { validationResult, matchedData } = require('express-validator')
const Auth = require('../databases/db_nosql/models/auth.mongodb.model')
const { generateToken } = require('../utility/auth.token.utility')
const { sendConfirmationEmail } = require('../services/emailer/auth.emailer.service')
const jwt = require("jsonwebtoken")

//convert role from member to admin or other only by the admin
//login, logout, onboarding, signup with oAuth
const signup = async (profile, email, done) => {
    try {
        user = await Auth.create({
            email,
            password: "",
            user: {
                username: profile.username,
                githubUsername: profile.username,
                githubProfile: profile.photos[0]?.value,
                gitId: profile.id,
            },
        })
    
        done(null, user)
    } catch (err) {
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

const confirmEmail = async (req, res) => {
    const {token} = req.query

    try {
        jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
            if (err) return res.status(401).json({ success: false, msg: "Unauthorized, Reset token has expired."})
            
            const id = decoded.id
            const user = await Auth.findById(id)
            if (!user) return res.status(404).json({ success: false, msg: "User not found, User does not exist" })
            
            user.updateOne(
            {_id: id},
            {$set: {
                "user.confirmed": data.confirmed,
            }}
        )
        })

        logToConsole("oauth controller confirm email controller", user)
        res.status(200).json({success: true, user})
    } catch (err) {
        logToConsole("oauth controller confirm email controller", err.message)
        res.status(500).json({success: false, error: err.message})
    }
}

const onboarding = async (req, res) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) return res.status(400).json({ success: false, msg: errors.array() })

    const data = matchedData(req)
    const id = req.user.userId

    try {
        // for this the front end needs to send it at once so that the data does not get replaced by null or empty values
        const user = await Auth.updateOne(
            {_id: id},
            {$set: {
                "user.specificRole": data.specificRole ?? "",
                "user.invited": data.invited ?? "",
                "user.usage": data.usage ?? "",
                "user.grinderGoal": data.grinderGoal ?? "",
            }}
        )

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
        done(null, user)
    } catch (err) {
        done(err)
    }
}

module.exports = {
    signup,
    sendEmail,
    confirmEmail,
    onboarding,
    login
}