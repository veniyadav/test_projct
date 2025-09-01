const express = require('express');
const router = express.Router();
const multer = require('multer');
const productCtrl = require('../controllers/productController');
const { ensureAuth, ensureRole } = require('../middleware/authMiddleware');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'));
  }
});
const upload = multer({ storage });

// Public listing & get
router.get('/', productCtrl.listProducts);
router.get('/:id', productCtrl.getProduct);

// Admin CRUD (protected)
router.post('/', ensureAuth, ensureRole('admin'), upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'images', maxCount: 10 }]), productCtrl.createProduct);
router.put('/:id', ensureAuth, ensureRole('admin'), upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'images', maxCount: 10 }]), productCtrl.updateProduct);
router.delete('/:id', ensureAuth, ensureRole('admin'), productCtrl.deleteProduct);

module.exports = router;