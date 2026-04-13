const db = require('../config/db');

// ✅ GET ALL ITEMS
exports.getItems = async (req, res) => {
  try {
    const userId = req.user.id;

    const [items] = await db.query(
      'SELECT * FROM items WHERE user_id = ?',
      [userId]
    );

    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching items ❌');
  }
};

// ✅ GET SINGLE ITEM
exports.getItemById = async (req, res) => {
  try {
    const userId = req.user.id;
    const itemId = req.params.id;

    const [items] = await db.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [itemId, userId]
    );

    if (items.length === 0) {
      return res.status(404).send('Item not found ❌');
    }

    res.json(items[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching item ❌');
  }
};

// ✅ CREATE ITEM
exports.createItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, description, status } = req.body;

    await db.query(
      'INSERT INTO items (user_id, title, description, status) VALUES (?, ?, ?, ?)',
      [userId, title, description, status || 'active']
    );

    res.send('Item created successfully ✅');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error creating item ❌');
  }
};

// ✅ UPDATE ITEM
exports.updateItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const itemId = req.params.id;
    const { title, description, status } = req.body;

    await db.query(
      'UPDATE items SET title=?, description=?, status=? WHERE id=? AND user_id=?',
      [title, description, status, itemId, userId]
    );

    res.send('Item updated successfully ✅');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error updating item ❌');
  }
};

// ✅ DELETE ITEM
exports.deleteItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const itemId = req.params.id;

    await db.query(
      'DELETE FROM items WHERE id=? AND user_id=?',
      [itemId, userId]
    );

    res.send('Item deleted successfully ✅');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error deleting item ❌');
  }
};

// ✅ STATS
exports.getStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const [stats] = await db.query(
      `SELECT 
        COUNT(*) as total,
        SUM(status='active') as active,
        SUM(status='pending') as pending,
        SUM(status='completed') as completed
       FROM items WHERE user_id = ?`,
      [userId]
    );

    res.json(stats[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching stats ❌');
  }
};