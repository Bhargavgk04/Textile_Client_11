const Admin = require('../models/Admin');
const Product = require('../models/Product');
const Category = require('../models/Category');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

// @desc    Auth admin & get token
// @route   POST /api/admin/login
// @access  Public
const authAdmin = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({ username });

    if (admin && (await bcrypt.compare(password, admin.password))) {
      res.json({
        _id: admin._id,
        username: admin.username,
        token: generateToken(admin._id),
      });
    } else {
      res.status(401);
      throw new Error('Invalid username or password');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Register a new admin (Setup purpose)
// @route   POST /api/admin/register
// @access  Public (or protected depending on requirements, making it public for easy initial setup, then you should remove or protect it)
const registerAdmin = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const adminExists = await Admin.findOne({ username });

    if (adminExists) {
      res.status(400);
      throw new Error('Admin already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const admin = await Admin.create({
      username,
      password: hashedPassword,
    });

    if (admin) {
      res.status(201).json({
        _id: admin._id,
        username: admin.username,
        token: generateToken(admin._id),
      });
    } else {
      res.status(400);
      throw new Error('Invalid admin data');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res, next) => {
  try {
    const totalProducts = await Product.countDocuments({});
    const totalCategories = await Category.countDocuments({});
    const recentProducts = await Product.find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('category', 'name');

    res.json({
      totalProducts,
      totalCategories,
      recentProducts,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { authAdmin, registerAdmin, getDashboardStats };
