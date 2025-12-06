//rate and character limiting
const { validationResult, matchedData } = require("express-validator")
const { grinderQuestion, grinderSuggestion } = require("../services/ai/ai.service")
const { logToConsole } = require("../utility/sample.utility")
const GrinderAI = require("../databases/db_nosql/models/ai.mongodb.model")

const grinderQuest = async (req, res) => {
    const errors = validationResult(req)
    
    if (!errors.isEmpty()) return res.status(400).json({success: false, msg: errors.array()})

    const data = matchedData(req)
    const question = data.question

    try {
        //find the user 

        //confirm if they exist

        const question = await grinderQuestion(question)
        const answer = JSON.parse(question.message.content)
        const extras = {
            openAIID: question.id,
            model: question.model,
            createdTime: question.createdTime
        }

        const response = await GrinderAI.create({
            question,
            answer,
            extras
        })

        res.status(200).json({success: true, response})
    } catch (err) {
        logToConsole("Grinder AI controller Question", err.message)
        res.status(500).json({success: false, error: err.message})
    }
}

const grinderSuggest = async (req, res) => {
    const errors = validationResult(req)
    
    if (!errors.isEmpty()) return res.status(400).json({success: false, msg: errors.array()})

    const data = matchedData(req)
    const question = data.question

    try {
        //find the user 

        //confirm if they exist

        const suggestion = await grinderSuggestion(question)
        const answer = JSON.parse(suggestion.message.content)
        const extras = {
            openAIID: suggestion.id,
            model: suggestion.model,
            createdTime: suggestion.createdTime
        }

        const response = await GrinderAI.create({
            question,
            answer,
            extras
        })

        res.status(200).json({success: true, response})
    } catch (err) {
        logToConsole("Grinder AI controller Suggestion", err.message)
        res.status(500).json({success: false, error: err.message})
    }
}

module.exports = {
    grinderQuest,
    grinderSuggest
}