const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const CustomerModel = require("../../models/customer");
const jwt = require("../../../libs/jwt");
const {deleteCustomerToken, storeCustomerToken} = require("../../../libs/token.service");
exports.register = async (req, res) => {
  try {
    // Validate form
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: "error",
        message: "Validator customer",
        errors: errors.array(),
      });
    }
    // Validate unique email
    const { fullName, email, password, phone, address } = req.body;
    const emailExists = await CustomerModel.findOne({ email });
    if (emailExists)
      return res.status(400).json({
        status: "error",
        message: "Email already exists",
      });

    // Validate unique phone
    const phoneExists = await CustomerModel.findOne({ phone });
    if (phoneExists)
      return res.status(400).json({
        status: "error",
        message: "Phone already exists",
      });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // Create customer
    const newCustomer = await CustomerModel.create({
      fullName,
      email,
      password: hashedPassword,
      phone,
      address,
    });
    return res.status(201).json({
      status: "success",
      message: "Registered customer successfully",
      data: newCustomer,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.login = async (req, res) => {
  try {
    const { body } = req;
    const isEmail = await CustomerModel.findOne({ email: body.email });
    if (!isEmail) {
      return res.status(400).json({
        status: "error",
        message: "Email  is incorrect",
      });
    }
    const isPassword = await bcrypt.compare(body.password, isEmail.password);
    if (!isPassword) {
      return res.status(400).json({
        status: "error",
        message: "Password is incorrect",
      });
    }
    //generate token
    const accessToken = await jwt.generateAccessToken(isEmail);
    const refreshToken = await jwt.generateRefreshToken(isEmail);
    const { password, ...others } = isEmail.toObject();
    //insert token to db
    storeCustomerToken(others._id, accessToken, refreshToken);

    //response token & customer info
    res.cookie("refreshToken", refreshToken, {
      httpOnly: false,
      secure: true,
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });
    return res.status(200).json({
      status: "success",
      message: "Login successfully",
      customer: others,
      accessToken: accessToken,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.logout = async (req, res) => {
  try {
    //move token from db to redis
    //delete token in db
    const { customer } = req;
    await deleteCustomerToken(customer.id);
    return res.status(200).json({
      status: "success",
      message: "Logout successfully",
    })
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.refreshToken = async (req, res) => {
  try {
    const { decoded } = req
    const accessToken = await jwt.generateAccessToken(decoded)
    return res.status(200).json({
      status: "success",
      message: "Generate access token successfully",
      accessToken: accessToken,
    })
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.getMe = async (req, res) => {
  try {
    const {customer} = req;
    return res.status(200).json({
      status: "success",
      message: "user profile retrieved successfully",
      data: customer,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
