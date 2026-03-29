const API_URL = 'http://localhost:5000/api';

// 1. Lấy danh sách sản phẩm và hiển thị lên bảng
async function loadProducts() {
    try {
        const res = await fetch(`${API_URL}/products`);
        const products = await res.json();
        const tbody = document.getElementById('admin-product-table');
        
        tbody.innerHTML = products.map(p => `
            <tr class="border-b hover:bg-gray-50 transition">
                <td class="p-3">
                    <img src="${p.thumbnail}" class="w-12 h-12 object-cover rounded shadow-sm">
                </td>
                <td class="p-3 font-medium">${p.name}</td>
                <td class="p-3 text-gray-600">${p.category_name || 'Chưa phân loại'}</td>
                <td class="p-3 font-bold text-organicaGreen">${Number(p.price).toLocaleString()}đ</td>
                <td class="p-3">
                    <span class="px-2 py-1 rounded-full text-xs ${p.stock < 10 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}">
                        Kho: ${p.stock}
                    </span>
                </td>
                <td class="p-3 text-right">
                    <button onclick="editProduct(${p.id})" class="text-blue-600 hover:text-blue-800 mr-3">
                        <i class="fas fa-edit"></i> Sửa
                    </button>
                    <button onclick="deleteProduct(${p.id})" class="text-red-600 hover:text-red-800">
                        <i class="fas fa-trash"></i> Xóa
                    </button>
                </td>
            </tr>
        `).join('');
    } catch (err) {
        console.error("Lỗi tải sản phẩm:", err);
    }
}

// 2. Thêm sản phẩm mới (Xử lý sự kiện từ Form Submit)
async function handleAddProduct(event) {
    event.preventDefault(); // Chặn load lại trang

    const formData = {
        name: document.getElementById('prod-name').value,
        category_id: document.getElementById('prod-category').value,
        price: document.getElementById('prod-price').value,
        stock: document.getElementById('prod-stock').value,
        thumbnail: document.getElementById('prod-img').value,
        description: document.getElementById('prod-desc').value,
        slug: slugify(document.getElementById('prod-name').value) // Tự động tạo slug
    };

    try {
        const res = await fetch(`${API_URL}/admin/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if (res.ok) {
            alert("✅ Thêm sản phẩm thành công!");
            location.reload(); // Load lại trang để thấy hàng mới
        }
    } catch (err) {
        alert("❌ Lỗi khi thêm sản phẩm!");
    }
}

// 3. Xóa sản phẩm
async function deleteProduct(id) {
    if (!confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?")) return;

    try {
        const res = await fetch(`${API_URL}/admin/products/${id}`, {
            method: 'DELETE'
        });

        if (res.ok) {
            alert("🗑️ Đã xóa sản phẩm!");
            loadProducts(); // Tải lại bảng mà không cần load trang
        }
    } catch (err) {
        console.error("Lỗi xóa:", err);
    }
}

// 4. Hàm bổ trợ: Biến Tiếng Việt có dấu thành Slug (Ví dụ: "Cà chua" -> "ca-chua")
function slugify(text) {
    return text.toString().toLowerCase().trim()
        .replace(/\s+/g, '-')           // Thay khoảng trắng bằng -
        .replace(/[^\w\-]+/g, '')       // Xóa ký tự đặc biệt
        .replace(/\-\-+/g, '-');        // Thay thế nhiều dấu - liên tiếp
}

// Khởi chạy khi trang load xong
document.addEventListener('DOMContentLoaded', loadProducts);