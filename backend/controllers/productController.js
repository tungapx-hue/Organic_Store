const { poolPromise } = require('../config/db');

exports.getProducts = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query(`
            SELECT p.*, c.name as category_name 
            FROM products p LEFT JOIN categories c ON p.category_id = c.id 
            WHERE p.status = 1
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getProductBySlug = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('slug', req.params.slug)
            .query('SELECT * FROM products WHERE slug = @slug');
        res.json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};