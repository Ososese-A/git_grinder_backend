
//one with sessions 

//one with JWT
const jwt = require("jsonwebtoken")
const { logToConsole } = require("../utility/sample.utility")

const oauthMiddleware = (req, res, next) => {
    // logToConsole("Log from oauth middleware", req.query.token)
    // logToConsole("Log from oauth middleware", req.cookies.jwt)
    const token = req.cookies.jwt

    if (!token) return res.status(401).json({success: false, error: "Unauthorized"})

    jwt.verify(
        token,
        process.env.JWT_SECRET,
        (err, decoded) => {
            if (err) return res.status(401).json({success: false, error: "Invalid token"})
            req.user = decoded;
            next()
        }
    )
}

module.exports = oauthMiddleware