const crypto = require('crypto')

const generatePassword = (length) => {
    const bytes = crypto.randomBytes(length)

    return bytes.toString("base64").slice(0, length)
}

module.exports = {generatePassword}