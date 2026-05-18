const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protectAdmin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.route('/').get(getProducts).post(protectAdmin, upload.single('image'), createProduct);
router
  .route('/:id')
  .get(getProductById)
  .put(protectAdmin, upload.single('image'), updateProduct)
  .delete(protectAdmin, deleteProduct);

module.exports = router;
