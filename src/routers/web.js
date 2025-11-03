const express = require('express');
const router = express.Router()

//import controller
const CategoryController=require('../apps/controllers/apis/category')
const OrderController=require('../apps/controllers/apis/order')
const ProductController = require('../apps/controllers/apis/product')
const CommentController = require('../apps/controllers/apis/comment')
const CustomerAuthController = require('../apps/controllers/apis/customerAuth')

//import middleware
const { registerRules } = require('../apps/middlewares/customerValidator')
const { loginRules, loginValidator } = require('../apps/middlewares/authValidator')
const { verifyAccessToken, verifyRefreshToken } = require('../apps/middlewares/customerAuth')
const { verifyCustomer } = require('../apps/middlewares/orderAuth')
const { createOrderRules, createOrderValidator } = require('../apps/middlewares/orderValidator')

router.get("/categories", CategoryController.findOne)
router.get("/categories/:id", CategoryController.findAll)
router.post("/categories", CategoryController.create)
router.put("/categories/:id", CategoryController.update)
router.delete("/categories/:id", CategoryController.remove)



router.get("/products", ProductController.findAll)
router.get("/products/:id", ProductController.findOne)
router.delete("/products/:id",ProductController.remove)

router.get("/products/:id/comments", CommentController.findAllByProductId)
router.post("/products/:id/comments", CommentController.create)
router.post("/products/:id/comments/:comment_id", CommentController.remove)

router.post("/auth/resource/register", registerRules,CustomerAuthController.register)
router.post("/auth/resource/login", loginRules,loginValidator,CustomerAuthController.login)
router.post("/auth/resource/logout",verifyAccessToken, CustomerAuthController.logout)
router.post("/auth/resource/refresh", verifyRefreshToken,CustomerAuthController.refreshToken)
router.get("/auth/resource/me", verifyAccessToken,CustomerAuthController.getMe)


router.post("/customers/orders",
  verifyCustomer,
  createOrderRules,
  createOrderValidator,
  OrderController.order);
router.get("/customers/orders",verifyAccessToken,OrderController.findByCustomerID);
router.get("/customers/orders/:id", verifyAccessToken,OrderController.findOne);
router.patch("/customers/orders/:id/cancel",verifyAccessToken, OrderController.cancel);

module.exports = router;