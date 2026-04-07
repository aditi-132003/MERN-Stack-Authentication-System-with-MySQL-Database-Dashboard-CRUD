const express = require('express');
const router = express.Router();
const {
    getItems,
    createItem,
    updateItem,
    deleteItem,
    getDashboardStats
} = require('../controllers/itemController');
const { protect } = require('../middleware/auth');

// Make sure stats route is BEFORE /:id to avoid "stats" being treated as an id
router.get('/stats/dashboard', protect, getDashboardStats);

router.route('/')
    .get(protect, getItems)
    .post(protect, createItem);

router.route('/:id')
    .put(protect, updateItem)
    .delete(protect, deleteItem);

module.exports = router;
