const express = require('express');
const router = express.Router();

const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getStats
} = require('../controllers/itemController');

const authMiddleware = require('../middleware/authMiddleware');

// 🔐 Protected routes
router.get('/', authMiddleware, getItems);
router.get('/:id', authMiddleware, getItemById);
router.post('/', authMiddleware, createItem);
router.put('/:id', authMiddleware, updateItem);
router.delete('/:id', authMiddleware, deleteItem);
router.get('/stats', authMiddleware, getStats);

module.exports = router;