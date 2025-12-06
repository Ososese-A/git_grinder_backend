//rate and character limiting

const express = require("express")
const router = express.Router()
const {checkSchema} = require("express-validator")
const aiValidationSchema = require("../models/validation/ai.validation.schema")
const {grinderQuest, grinderSuggest} = require("../controllers/grinder.ai.controller")

router.post("/question", checkSchema(aiValidationSchema), grinderQuest)

router.post("/suggestion", checkSchema(aiValidationSchema), grinderSuggest)

module.exports = router