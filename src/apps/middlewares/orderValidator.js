const { body, validationResult } = require("express-validator");
const createOrderRules = [
  body("fullName").notEmpty().withMessage("full Name is invalid"),
  body("phone").notEmpty().withMessage("phone is required"),
  body("email").isEmail().withMessage("email invalid"),
  body("address").notEmpty().withMessage("address is required"),
];
const createOrderValidator = (req, res, next) => {
  // Nếu đã có customer thì không cần validate form
  if (req.customer) return next();
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: "error",
      message: "Validator failed",
      errors: errors.array(),
    });
  }
  return next();
};
module.exports = { createOrderRules, createOrderValidator };
