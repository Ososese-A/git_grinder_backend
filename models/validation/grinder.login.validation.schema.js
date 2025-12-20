const { checkSchema } = require("express-validator");

const grinderLoginValidationSchema = checkSchema({
    email: {
        normalizeEmail: true,

        notEmpty: {
            errorMessage: "Email must not be empty"
        },

        isString: {
            errorMessage: "Email must be a string"
        },

        isEmail: {
            errorMessage: "Invalid Email"
        }
    },

    password: {
        notEmpty: {
            errorMessage: "Password must not be empty"
        },

        isLength: {
            options: {
                min: 8,
                max: 8
            },

            errorMessage: "Incorrect password please try again later"
        },

        isString: {
            errorMessage: "Password must be a string"
        }
    }
})

module.exports = grinderLoginValidationSchema