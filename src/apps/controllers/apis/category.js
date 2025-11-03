const CategoryModel = require("../../models/category");
exports.findOne = async (req, res) => {
  try {
    const categories = await CategoryModel.find();
    return res.status(200).json({
      status: "success",
      message: "get categories successfully",
      data: categories,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.findAll = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await CategoryModel.findById(id);
    if (!category) {
      return res.status(400).json({
        status: "error",
        message: "Category not found",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "get category successfully",
      data: category,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.create = async (req, res) => {
  try {
    const { body } = req;
    let category = {};
    const existedCategory = await CategoryModel.findOne({ name: body.name });
    if (existedCategory) {
      return res.status(400).json({
        status: "error",
        message: "Category already exists",
      });
    } else {
      category.name = body.name;
      new CategoryModel(category).save();
      return res.status(200).json({
        status: "success",
        message: "Create category successfully",
        data: category,
      });
    }
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.update = async (req, res) => {
  try{
    const { id } = req.params
    if(!id){
      return res.status(400).json({
        status: "error",
        message: "Category ID is required",
      });
    }
    const { body } = req
    let category = await CategoryModel.findById(id)
    const existedCategory = await CategoryModel.findOne({ _id: { $ne: category._id }, name: body.name });
    if(existedCategory){
      return res.status(400).json({
        status: "error",
        message: "Category name already exists",
      });
    } else {
      category.name = body.name
      await category.save()
      return res.status(200).json({
        status: "success",
        message: "Update category successfully",
        data: category,
      });
    }
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
exports.remove = async (req, res) => { 
  try {
    const { id } = req.params
    const category = await CategoryModel.findById(id)
    if (!category) {
      return res.status(400).json({
        status: "error",
        message: "Category not found",
      });
    }
    await CategoryModel.deleteOne({ _id: id });
    return res.status(200).json({
      status: "success",
      message: "Delete category successfully",
      data:null
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
}