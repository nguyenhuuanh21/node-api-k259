const ProductModel = require("../../models/product");
const OrderModel = require("../../models/order");
const sendMail = require("../../../emails/mail");
const config = require("config");
const paginate = require("../../../libs/paginate");
exports.order = async (req, res) => {
  try {
    let customerInfo = {};

    if (req.customer) {
      // Customer login
      customerInfo.customer_id = req.customer._id;
      customerInfo.fullName = req.customer.fullName;
      customerInfo.phone = req.customer.phone;
      customerInfo.email = req.customer.email;
      customerInfo.address = req.customer.address;
    } else {
      //guest
      const { fullName, phone, email, address } = req.body;
      customerInfo.fullName = fullName;
      customerInfo.phone = phone;
      customerInfo.email = email;
      customerInfo.address = address;
    }
    // Create new items
    let totalPrice = 0;
    let ordersItem = [];
    let orderMail = [];
    const { items } = req.body;
    for (const item of items) {
      const product = await ProductModel.findById(item.prd_id);
      if (!product) {
        return res.status(404).json({
          status: "error",
          message: `Product ${item.prd_id} not found`,
        });
      }
      totalPrice += item.qty * product.price;
      ordersItem.push({
        prd_id: item.prd_id,
        qty: item.qty,
        price: product.price,
      });
      orderMail.push({
        name: product.name,
        qty: item.qty,
        price: product.price,
      });
    }
    // Create order
    const order = await OrderModel.create({
      ...customerInfo,
      totalPrice: totalPrice,
      items: ordersItem,
    });
    //send mail
    await sendMail(`${config.get("mail.mailTemplates")}/mailOrder.ejs`, {
      ...customerInfo,
      totalPrice:totalPrice,
      items: orderMail,
      subject: "xác nhận đơn hàng từ vietpro shop ✔",
    });
    return res.status(201).json({
      status: "success",
      message: "create order successfully",
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.findByCustomerID = async (req, res) => {
  try {
    const { id } = req.customer;
    const query = {};
    query.customer_id = id;
    const page=Number(req.query.page)||1;
    const limit=Number(req.query.limit)||10;
    const skip=(page*limit)-limit;
    const orders = await OrderModel.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    return res.status(200).json({
      status: "success",
      message: "Get orders successfully",
      data: orders,
      page:await paginate(page,limit,OrderModel,query)
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.findOne = async (req, res) => {
  try {
    const userId=req.customer.id;
    const { id } = req.params;
    const order = await OrderModel.findOne({ _id: id, customer_id: userId });
    if (!order) {
      return res.status(404).json({
        status: "error",
        message: "Order not found",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "Get order successfully",
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.cancel = async (req, res) => {
  try {
    const  userId  = req.customer.id;
    const {id}=req.params
    const order = await OrderModel.findOneAndUpdate({_id:id, customer_id: userId},{status:"canceled"},{new:true});
    if (!order) {
      return res.status(404).json({
        status: "error",
        message: "Order not found",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "Cancel order successfully",
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
