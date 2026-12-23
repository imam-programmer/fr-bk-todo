const Category=require("../models/CategoryModel")
const CategoryController = async (req, res) => {
  const { title, creator } = req.body;
  if (!title || !creator) {
    return res.status(400).json({
      success: false,
      message: "All fild's are required",
    });
  }
  const data=new Category({
    title:title,
    creator:creator
  }).save()
  res.status(201).json({
    success: true,
    message: "Category created",
  });
};
module.exports = CategoryController;
