const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    // username: String
    username: {
        type: mongoose.Schema.Types.String,
        unique: true,
        required: true
    },

    gitId: {
        type: mongoose.Schema.Types.String,
        unique: true,
        required: true
    },

    // githubUsername: String
    githubUsername: {
        type: mongoose.Schema.Types.String,
        unique: true,
        required: true
    },

    // githubProfile: String (url to git hub profile image)
    githubProfile: {
        type: mongoose.Schema.Types.String,
    },

    // authMethod: String
    authMethod: {
        type: mongoose.Schema.Types.String,
        enum: ["github", "google", "plain"],
        default: "github"
    },

    // confirm: Boolean (for email confirmation)
    confirmed: {
        type: mongoose.Schema.Types.Boolean,
        default: false
    },

    // SpecificRole: String
    specificRole: {
        type: mongoose.Schema.Types.String,
        enum: ["educator", "student", "other"]
    },

    // invited: String[] (list of emails)
    invited: {
        type: [mongoose.Schema.Types.String]
    },

    // level: String
    level: {
        type: mongoose.Schema.Types.String,
        enum: ["School", "Work", "Personal projects", "Open Source Collaboration", "Something else"]
    },

    // usage: String
    usage: {
        type: mongoose.Schema.Types.String,
        enum: ["college / university", "online course / bootcamp", "something else"]
    },

    // grinderGoal: String
    grindrGoal: {
        type: mongoose.Schema.Types.String,
        enum: ["acolyte", "pro", "10x", "decorative"]
    },

    // grinderStats: { }
    grinderStats: {
         // commits: Number
         commits: {
            type: mongoose.Schema.Types.Number,
         },

        //  missed commit: Number
        missed: {
            type: mongoose.Schema.Types.Number,
        },

        //  next commit: String (Date)
        nextCommit: {
            type: mongoose.Schema.Types.String,
        },

        //  last commit: String (Date)
        lastCommit: {
            type: mongoose.Schema.Types.String,
        }
    },

    //  isScheduleEnabled: Boolean
    isScheduleEnabled: {
        type: mongoose.Schema.Types.Boolean,
    },

    // schedule: {}
    schedule: {
        type: {},
    },

    // isAutoCommitEnabled: Boolean
    isAutoCommitEnabled: {
        type: mongoose.Schema.Types.Boolean,
    },

    // projectSuggestions: ObjedtId [] (list of project suggestion ids)
    projectSuggestions: {
        type: mongoose.Schema.Types.ObjectId,
    },

    // topProjects: ObjectId[]
    topProjects: {
        type: mongoose.Schema.Types.ObjectId,
    },

    // completedProjects: ObjectId[]
    completedProjects: {
        type: mongoose.Schema.Types.ObjectId,
    },

    // subscription: String
    subscription: {
        type: mongoose.Schema.Types.String,
    },

    // isExpired: Boolean
    isExpired: {
        type: mongoose.Schema.Types.Boolean,
    },

    // transactions: ObjectId[]
    transactions: {
        type: mongoose.Schema.Types.ObjectId,
    },

    // isCliActive: Boolean
    isCliActive: {
        type: mongoose.Schema.Types.Boolean,
        default: false
    },

    // cli token string
    cliToken: {
        type: mongoose.Schema.Types.String
    }

}, {timestamps: true})

module.exports = userSchema