require("dotenv").config()
const express = require("express")
const logger = require("./middleware/logger.middleware")
const mongodbConnect = require("./databases/db_nosql/mongodb.connect")
const sampleRoute = require("./routes/sample.routes")
const grinderAIRoute = require("./routes/grinder.ai.routes")
const authRoute = require("./routes/auth.route")
const oauthRoute = require("./routes/oauth.route")
const paymentRoute = require("./routes/payment.route")
const viewsRoute = require("./routes/test.views.routes")
const imageRoute = require("./routes/test.image.processor.route")
const cors = require('cors')
const githubPassport = require('./configs/oauth_strategies/github.strategy.config')
const oauthMiddleware = require("./middleware/oauth.middleware")
const cookieParser = require("cookie-parser")

const app = express()

app.use(cors())
// remeber the cors configuration when they are on different backends and we are using cookies
// app.use(
//     cors({
//         origin: "https://frontend.com",
//         credentials: true
//     })
// )
app.use(cookieParser())
app.use(express.json())
app.use(logger)

app.use(githubPassport.initialize())

app.use("/api/v1/oauth/", oauthRoute)
// app.use("/api/v1/auth/", authRoute)
app.use("/api/v1/sample", sampleRoute)
app.use("/api/v1/grinderAi", grinderAIRoute)
// http://localhost:8080/api/v1/payment/paystack/verify?paymentReference=6emguveib8
app.use("/api/v1/payment/", paymentRoute)

// http://localhost:8080/api/v1/test/views/oauth
// http://localhost:8080/api/v1/test/views/pay
// http://localhost:8080/api/v1/test/views/pay REF-1759143347457
// http://localhost:8080/api/v1/test/views/verify-pay/:status/:msg
app.use("/api/v1/test/views", viewsRoute)

app.use("/api/v1/test/image", imageRoute)

app.get("/home", (req, res) => {
    res.json({msg: "Hello world"})
})

app.get("/dashboard", oauthMiddleware,  (req, res) => {
    console.log("from the dashboard")
    console.log(req.user)
    res.status(200).json({msg: `This is the user ${req.user.userId}`, user: req.user})
})

const PORT = 9000 || process.env.PORT
app.listen(PORT, () => {
    mongodbConnect()
    console.log(`Ready and listening at port: ${PORT}`)
})