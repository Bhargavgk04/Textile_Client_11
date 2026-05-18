const express = require('express');
const router = express.Router();
const {
  getCategories,
  createCategory,
  deleteCategory,
  updateCategory,
} = require('../controllers/categoryController');
const { protectAdmin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.route('/').get(getCategories).post(protectAdmin, upload.single('image'), createCategory);
router
  .route('/:id')
  .put(protectAdmin, upload.single('image'), updateCategory)
  .delete(protectAdmin, deleteCategory);

module.exports = router;
