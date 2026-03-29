const API_ADMIN = 'http://localhost:5000/api/admin';

async function initDashboard() {
    try {
        const res = await fetch(`${API_ADMIN}/dashboard`);
        const data = await res.json();

        // Đổ số liệu vào các thẻ Card
        document.getElementById('revenue').innerText = data.stats.totalRevenue.toLocaleString() + 'đ';
        document.getElementById('new-orders').innerText = data.stats.newOrders;
        document.getElementById('total-products').innerText = data.stats.totalProducts;

        // Hiển thị danh sách 5 đơn hàng gần nhất
        const orderList = document.getElementById('recent-orders');
        orderList.innerHTML = data.recentOrders.map(order => `
            <tr class="border-b text-sm">
                <td class="p-3">#${order.id}</td>
                <td class="p-3">${order.name}</td>
                <td class="p-3 font-bold">${order.total_price.toLocaleString()}đ</td>
                <td class="p-3"><span class="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">Chờ xử lý</span></td>
            </tr>
        `).join('');
    } catch (err) {
        console.error("Lỗi Dashboard:", err);
    }
}

document.addEventListener('DOMContentLoaded', initDashboard);