const TokenModel = require("../apps/models/token");
const {addTokenBlacklist}=require("./redis.token")
exports.storeCustomerToken = async (customerId,accessToken,refreshToken) => {
    const token = await TokenModel.findOne({ customerId })
    if (token) {
        this.deleteCustomerToken(customerId);
    }
    await TokenModel({
        customerId,
        accessToken,
        refreshToken
    }).save()
}
exports.deleteCustomerToken = async (customerId) => { 
    const token = await TokenModel.findOne({ customerId })
    if (!token) {
        const error = new Error("Token not found");
        error.status = 404;
        throw error;
    }
    //move token to redis
    await addTokenBlacklist(customerId);
    //delete token from db
    await TokenModel.deleteOne({ customerId });
}