
const mongoose = require('../../common/init.mongo')();
const tokenSchema = new mongoose.Schema(
    {
        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Customer',
            required: true,
        },
        accessToken: {
            type: String,
            required: true,
        },
        refreshToken: {
            type: String,
            required: true,
        }
    },
    { timestamps: true }
)
const TokenModel = mongoose.model('Token', tokenSchema, 'tokens');
module.exports = TokenModel;