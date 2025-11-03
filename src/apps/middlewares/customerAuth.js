const jwt = require("jsonwebtoken");
const CustomerModel = require("../models/customer");
const config = require("config");
const redisClient=require("../../common/init.redis");
exports.verifyAccessToken = async (req, res, next) => {
  try {
    const token = req.headers?.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "access token is required",
      });
    }
    //check token in backlist token
    const isTokenBlacklisted =await redisClient.get(`tb_${token}`)
    if (isTokenBlacklisted) { 
      return res.status(401).json({
        status: "error",  
        message: "The token has been revoked",
      })
    }
    jwt.verify(token, config.get("app.jwtAccessKey"), async (err, decoded) => {
      if (err) {
        if (err.name === "TokenExpiredError") {
          return res.status(401).json({
            status: "error",
            message: "refresh token is expired",
          });
        }
        if (err.name === "JsonWebTokenError") {
          return res.status(401).json({
            status: "error",
            message: "Invalid refresh token",
          });
        }
      }
      // console.log(decoded);
      //{
      //   id: '68dbe1b978bf3adc87853cfa',
      //   email: 'a@gmail.com',
      //   iat: 1759291177,
      //   exp: 1759294777
      // }
      const customer = await CustomerModel.findById(decoded.id).select(
        "-password"
      );
      req.customer = customer;
      next();
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.verifyRefreshToken = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "refresh token is required",
      });
    }
    jwt.verify(token, config.get("app.jwtRefreshKey"), async (err, decoded) => {
      if (err) {
        if (err.name === "TokenExpiredError") {
          return res.status(401).json({
            status: "error",
            message: "refresh token is expired",
          });
        }
        if (err.name === "JsonWebTokenError") {
          return res.status(401).json({
            status: "error",
            message: "Invalid refresh token",
          });
        }
      }      
      req.decoded = decoded;
      next();
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
