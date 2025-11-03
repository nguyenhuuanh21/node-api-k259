
const ProductModel=require("../../models/product");
const paginate=require("../../../libs/paginate");
const c = require("config");

exports.findAll = async (req, res) => { 
    try {
        const query = {}
        if (req.query.is_featured) query.is_featured = req.query.is_featured
        if(req.query.keyword) query.$text={$search: req.query.keyword}
        // {$text: {$search: value}}
        const page = Number(req.query.page) || 1
        const limit = Number(req.query.limit) || 10
        const skip=(page*limit)-limit
        const products = await ProductModel.find(query)
            .skip(skip)
            .limit(limit)
            .sort({ _id: -1 })
        return res.status(200).json({
            status: "success",
            message: "get products successfully",
            data: products,
            page:await paginate(page,limit,ProductModel,query)
        })
    } catch (error) {
       return res.status(500).json({
           status: "error",
           message: "Internal server error",
           error: error.message,
       });
    }
}
exports.findOne = async (req, res) => { 
    try {
        const { id } = req.params
        const product =await ProductModel.findById(id)
        if(!product) return res.status(404).json({
            status: "error",
            message: "Product not found",
            data: null,
        })
        return res.status(200).json({
            status: "success",
            message: "get product successfully",
            data: product,
        })
    } catch (error) { 
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message,
        })
    }
}
exports.remove = async (req, res) => { 
    try {
        const { comment_id } = req.params
        const product =await ProductModel.findByIdAndDelete(comment_id)
        if(!product) return res.status(404).json({
            status: "error",
            message: "Product not found",
            data: null,
        })
        return res.status(200).json({
            status: "success",
            message: "delete product successfully",
            data: null,
        })
    } catch (error) { 
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message,
        })
    }
}