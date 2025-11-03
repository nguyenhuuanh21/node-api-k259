
const { body } = require("express-validator");

exports.registerRules = [
    body("fullName").notEmpty().withMessage("Full name is required"),
    body("email").isEmail().withMessage("Email is invalid"),
    body("password").isLength({ min: 3 }).withMessage("Password must be at least 3 characters"),
    body("phone").notEmpty().withMessage("Phone is required"),
    body("address").notEmpty().withMessage("Address is required")
]