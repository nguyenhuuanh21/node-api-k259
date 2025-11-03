
const CommentModel = require("../../models/comment");
const paginate = require("../../../libs/paginate");
const { remove } = require("../../models/category");
exports.findAllByProductId = async (req, res) => { 
    try {
        const { id } = req.params 
        const query = {}
        query.product_id = id
        const sort = {}
        if (req.query.sort) { 
            sort._id=req.query.sort==="true"?1:-1
        } else {
            sort._id=-1
        }
        const page=Number(req.query.page)||1
        const limit=Number(req.query.limit)||10
        const skip=(page*limit)-limit
        const comments = await CommentModel.find({ product_id: id })
            .skip(skip)
            .limit(limit)
            .sort(sort)
        return res.status(200).json({
            status: "success",
            message: "get comments successfully",
            data: comments,
            page: await paginate(page, limit, CommentModel, query)
        })
    }catch (error) { 
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message,
        })
    }
}
exports.create = async (req, res) => { 
    try {
        const { id } = req.params
        const { body } = req
        if(body.name==="") return res.status(400).json({
            status: "error",
            message: "Name is required",
        })
        if(body.content==="") return res.status(400).json({
            status: "error",
            message: "Content is required",
        })
        if(body.email==="") return res.status(400).json({
            status: "error",
            message: "email is required",
        })      
        const newComment=await CommentModel.create({
            name: body.name,
            email: body.email,
            content: body.content,
            product_id: id
        })
        return res.status(200).json({
            status: "success",
            message: "create comment successfully",
            data: newComment
        })
    }catch (error) { 
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message,
        })
    }
}
exports.remove = async (req, res) => {
    try {
        const { id } = req.params
        const comment=await CommentModel.findByIdAndDelete(id)
        if(!comment) return res.status(404).json({
            status: "error",
            message: "Comment not found",
            data: null,
        })
        return res.status(200).json({
            status: "success",
            message: "Delete comment successfully",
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
        