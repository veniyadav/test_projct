const express = require('express');
const router = express.Router();
const adminCtrl = require('../controllers/adminController');
const { ensureAuth, ensureRole } = require('../middleware/authMiddleware');

// All admin user management routes: protected
router.use(ensureAuth, ensureRole('admin'));

router.post('/users', adminCtrl.createUser);
router.get('/users', adminCtrl.listUsers);
router.get('/users/:id', adminCtrl.getUser);
router.put('/users/:id', adminCtrl.updateUser);
router.delete('/users/:id', adminCtrl.deleteUser);

module.exports = router;