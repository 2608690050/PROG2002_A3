import { Router } from 'express';
import pool from '../event_db.js';
const router = Router();

// Get all categories
router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, name, description FROM categories ORDER BY name');
    res.json({ success: true, data: rows });
  } catch (e) { 
    res.status(500).json({ success: false, message: e.message }); 
  }
});

// Get single category
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT id, name, description FROM categories WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    
    res.json({ success: true, data: rows[0] });
  } catch (e) { 
    res.status(500).json({ success: false, message: e.message }); 
  }
});

// Create new category
router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required' });
    }
    
    const [result] = await pool.query(
      'INSERT INTO categories (name, description) VALUES (?, ?)',
      [name, description || null]
    );
    
    res.status(201).json({ 
      success: true, 
      message: 'Category created successfully',
      data: { id: result.insertId, name, description }
    });
  } catch (e) { 
    res.status(500).json({ success: false, message: e.message }); 
  }
});

// Update category
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required' });
    }
    
    const [result] = await pool.query(
      'UPDATE categories SET name = ?, description = ? WHERE id = ?',
      [name, description || null, id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    
    res.json({ 
      success: true, 
      message: 'Category updated successfully',
      data: { id: parseInt(id), name, description }
    });
  } catch (e) { 
    res.status(500).json({ success: false, message: e.message }); 
  }
});

// Delete category
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if category is used by any events
    const [events] = await pool.query('SELECT COUNT(*) as count FROM events WHERE category_id = ?', [id]);
    
    if (events[0].count > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot delete category that is used by events' 
      });
    }
    
    const [result] = await pool.query('DELETE FROM categories WHERE id = ?', [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    
    res.json({ 
      success: true, 
      message: 'Category deleted successfully' 
    });
  } catch (e) { 
    res.status(500).json({ success: false, message: e.message }); 
  }
});

export default router;


