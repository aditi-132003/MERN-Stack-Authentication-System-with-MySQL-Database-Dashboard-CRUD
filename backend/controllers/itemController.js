const { getDb } = require('../config/db');

// @desc    Get all items for a user
// @route   GET /api/items
// @access  Private
const getItems = async (req, res) => {
    try {
        const db = getDb();
        const items = await db.all('SELECT * FROM items WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new item
// @route   POST /api/items
// @access  Private
const createItem = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        const db = getDb();
        
        if (!title) {
            res.status(400);
            throw new Error('Please add a title field');
        }

        const itemStatus = status || 'pending';

        const result = await db.run(
            'INSERT INTO items (user_id, title, description, status) VALUES (?, ?, ?, ?)',
            [req.user.id, title, description, itemStatus]
        );

        const newItem = await db.get('SELECT * FROM items WHERE id = ?', [result.lastID]);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(res.statusCode === 200 ? 500 : res.statusCode).json({ message: error.message });
    }
};

// @desc    Update an item
// @route   PUT /api/items/:id
// @access  Private
const updateItem = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        const db = getDb();

        const item = await db.get('SELECT * FROM items WHERE id = ?', [req.params.id]);

        if (!item) {
            res.status(404);
            throw new Error('Item not found');
        }

        // Check for user
        if (item.user_id !== req.user.id) {
            res.status(401);
            throw new Error('User not authorized');
        }

        const updatedTitle = title || item.title;
        const updatedDescription = description !== undefined ? description : item.description;
        const updatedStatus = status || item.status;

        await db.run(
            'UPDATE items SET title = ?, description = ?, status = ? WHERE id = ?',
            [updatedTitle, updatedDescription, updatedStatus, req.params.id]
        );

        const updatedItem = await db.get('SELECT * FROM items WHERE id = ?', [req.params.id]);
        res.status(200).json(updatedItem);
    } catch (error) {
        res.status(res.statusCode === 200 ? 500 : res.statusCode).json({ message: error.message });
    }
};

// @desc    Delete an item
// @route   DELETE /api/items/:id
// @access  Private
const deleteItem = async (req, res) => {
    try {
        const db = getDb();

        const item = await db.get('SELECT * FROM items WHERE id = ?', [req.params.id]);

        if (!item) {
            res.status(404);
            throw new Error('Item not found');
        }

        // Check for user
        if (item.user_id !== req.user.id) {
            res.status(401);
            throw new Error('User not authorized');
        }

        await db.run('DELETE FROM items WHERE id = ?', [req.params.id]);

        res.status(200).json({ id: req.params.id });
    } catch (error) {
        res.status(res.statusCode === 200 ? 500 : res.statusCode).json({ message: error.message });
    }
};

// @desc    Get dashboard statistics for a user
// @route   GET /api/items/stats/dashboard
// @access  Private
const getDashboardStats = async (req, res) => {
    try {
        const db = getDb();
        
        // Single query is better but sqlite3 might lack some advanced group-by pivots
        const counts = await db.all('SELECT status, COUNT(*) as count FROM items WHERE user_id = ? GROUP BY status', [req.user.id]);
        
        const stats = {
            total: 0,
            active: 0,
            pending: 0,
            completed: 0
        };

        counts.forEach(row => {
            stats[row.status] = row.count;
            stats.total += row.count;
        });

        res.status(200).json(stats);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getItems,
    createItem,
    updateItem,
    deleteItem,
    getDashboardStats
};
