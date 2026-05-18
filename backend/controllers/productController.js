const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');
const streamUpload = require('../utils/streamUpload');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: 'i',
          },
        }
      : {};

    const categoryFilter = req.query.category
      ? { category: req.query.category }
      : {};

    const products = await Product.find({ ...keyword, ...categoryFilter }).populate('category', 'name');
    res.json(products);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name');

    if (product) {
      res.json(product);
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const { name, price, description, category, size, weight, gsm, availability, inStock } = req.body;

    if (!req.file) {
      res.status(400);
      throw new Error('Please upload an image');
    }

    // Upload image to Cloudinary
    const result = await streamUpload(req, 'dev_textile_products');

    const product = new Product({
      name,
      price: Number(price),
      description,
      category,
      size,
      weight,
      gsm: Number(gsm),
      availability,
      inStock: inStock === 'true' || inStock === true,
      image: result.secure_url,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    const { name, price, description, category, size, weight, gsm, availability, inStock } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.price = price ? Number(price) : product.price;
      product.description = description || product.description;
      product.category = category || product.category;
      product.size = size || product.size;
      product.weight = weight || product.weight;
      product.gsm = gsm ? Number(gsm) : product.gsm;
      product.availability = availability || product.availability;
      
      if (inStock !== undefined) {
        product.inStock = inStock === 'true' || inStock === true;
      }

      if (req.file) {
        // Upload new image
        const result = await streamUpload(req, 'dev_textile_products');
        product.image = result.secure_url;
      }

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.deleteOne({ _id: product._id });
      res.json({ message: 'Product removed' });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
