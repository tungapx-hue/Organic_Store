const { poolPromise, sql } = require('../config/db');

// Hàm 1: Tạo đơn hàng POS (Đã có)
exports.createPosOrder = async (req, res) => { /* Code cũ của bạn */ };

// Hàm 2: Cập nhật trạng thái (Sửa lỗi dòng 9 staffRoutes)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const pool = await poolPromise;
        await pool.request()
            .input('id', sql.Int, id)
            .input('status', sql.Int, status)
            .query('UPDATE orders SET status = @status WHERE id = @id');
        res.json({ success: true, message: "Cập nhật thành công" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};