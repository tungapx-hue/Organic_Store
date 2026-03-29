const { poolPromise, sql } = require('../config/db');

// Thống kê Dashboard & Biểu đồ
exports.getDashboardData = async (req, res) => {
    try {
        const pool = await poolPromise;
        const stats = await pool.request().query(`
            SELECT 
                (SELECT SUM(total_price) FROM orders WHERE status = 2) AS totalRevenue,
                (SELECT COUNT(*) FROM orders WHERE status = 0) AS pendingOrders,
                (SELECT COUNT(*) FROM products WHERE stock < 10) AS lowStockAlert,
                (SELECT COUNT(*) FROM users) AS totalCustomers
        `);
        res.json(stats.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Quản lý Nhân sự & Ca trực
exports.getEmployees = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query(`
            SELECT e.*, s.name as shift_name, s.time_range 
            FROM employees e JOIN shifts s ON e.shift_id = s.id
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Quản lý Khuyến mãi
exports.getCoupons = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM coupons');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};