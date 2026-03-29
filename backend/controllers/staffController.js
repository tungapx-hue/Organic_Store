const { poolPromise, sql } = require('../config/db');

exports.createPosOrder = async (req, res) => {
    try {
        const { user_id, items, total_price, coupon_id } = req.body;
        const pool = await poolPromise;
        
        // 1. Tạo đơn hàng (Status 2 = Hoàn thành tại quầy)
        const orderResult = await pool.request()
            .input('uid', sql.Int, user_id)
            .input('total', sql.Decimal(18,0), total_price)
            .input('cid', sql.Int, coupon_id)
            .query(`
                INSERT INTO orders (user_id, total_price, coupon_id, status, payment_status, created_at)
                OUTPUT INSERTED.id VALUES (@uid, @total, @cid, 2, 1, GETDATE())
            `);
        
        const orderId = orderResult.recordset[0].id;

        // 2. Trừ kho & Lưu chi tiết & Tích điểm
        for (let item of items) {
            await pool.request()
                .input('oid', sql.Int, orderId)
                .input('pid', sql.Int, item.id)
                .input('qty', sql.Int, item.quantity)
                .input('price', sql.Decimal(18,0), item.price)
                .query(`
                    INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (@oid, @pid, @qty, @price);
                    UPDATE products SET stock = stock - @qty WHERE id = @pid;
                `);
        }
        
        // Cập nhật chi tiêu khách hàng để nâng hạng
        await pool.request().input('uid', sql.Int, user_id).input('amt', sql.Decimal(18,0), total_price)
            .query('UPDATE users SET total_spent = total_spent + @amt WHERE id = @uid');

        res.json({ message: "Thanh toán thành công!", orderId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};