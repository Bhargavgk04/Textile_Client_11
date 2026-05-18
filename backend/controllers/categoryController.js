const Category = require('../models/Category');
const streamUpload = require('../utils/streamUpload');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({}).populate('parentCategory', 'name');
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a category
// @route   POST /api/categories
// @access  Private/Admin
const createCategory = async (req, res, next) => {
  try {
    const { name, description, parentCategory } = req.body;

    const categoryExists = await Category.findOne({ name });
    if (categoryExists) {
      res.status(400);
      throw new Error('Category already exists');
    }

    let imageUrl = '';
    if (req.file) {
      const result = await streamUpload(req, 'dev_textile_categories');
      imageUrl = result.secure_url;
    }

    const category = new Category({
      name,
      description,
      image: imageUrl,
      parentCategory: parentCategory || null,
    });

    const createdCategory = await category.save();
    res.status(201).json(createdCategory);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a category
// @route   DELETE /api/categories/:id
// @access  Private/Admin
const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (category) {
      // Check if this category is a parent to others
      const hasChildren = await Category.findOne({ parentCategory: category._id });
      if (hasChildren) {
        res.status(400);
        throw new Error('Cannot delete category that has subcategories. Remove subcategories first.');
      }

      await Category.deleteOne({ _id: category._id });
      res.json({ message: 'Category removed' });
    } else {
      res.status(404);
      throw new Error('Category not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update a category
// @route   PUT /api/categories/:id
// @access  Private/Admin
const updateCategory = async (req, res, next) => {
  try {
    const { name, description, parentCategory } = req.body;

    const category = await Category.findById(req.params.id);

    if (category) {
      category.name = name || category.name;
      category.description = description || category.description;
      category.parentCategory = parentCategory || category.parentCategory;

      if (req.file) {
        const result = await streamUpload(req, 'dev_textile_categories');
        category.image = result.secure_url;
      }

      const updatedCategory = await category.save();
      res.json(updatedCategory);
    } else {
      res.status(404);
      throw new Error('Category not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  createCategory,
  deleteCategory,
  updateCategory,
};
