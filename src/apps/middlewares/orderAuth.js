const config = require("config");
const jwt = require("jsonwebtoken");
const CustomerModel = require("../models/customer");
exports.verifyCustomer = async (req, res, next) => {
  try {
    const token = req.headers?.authorization?.split(" ")[1];
    if (!token) {
      req.customer = null;
      return next();
    }
    jwt.verify(token, config.get("app.jwtAccessKey"), async (err, decoded) => {
      if (err) {
        req.customer = null;

        return next();
      }
      const customer = await CustomerModel.findById(
        decoded._id || decoded.id
      ).select("-password");
      req.customer = customer;

      return next();
    });
  } catch (error) {
    req.customer = null;
    return next();
  }
};
