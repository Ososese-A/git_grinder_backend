const mongoose = require("mongoose")
const userSchema = require("./user.mongodb.model")

const authValidationSchema = new mongoose.Schema({
    // role: String
    role: {
        type: mongoose.Schema.Types.String,
        enum: ["user", "admin"],
        default: "user"
    },

    user: {
        type: userSchema
    },

    password: {
        type: mongoose.Schema.Types.String,
        required: true
    },

    email: {
        type: mongoose.Schema.Types.String,
        required: true,
        unique: true
    },

    resetToken: {
        type: mongoose.Schema.Types.String,
    },

    otpIds: {
        type: mongoose.Schema.Types.ObjectId
    },

    twoFactorSecret: { 
        type: mongoose.Schema.Types.String
    },
    
    isTwoFactorEnabled: { 
        type: mongoose.Schema.Types.Boolean, 
        default: false 
    },

}, {timestamps: true})

module.exports = mongoose.model("Auth", authValidationSchema)