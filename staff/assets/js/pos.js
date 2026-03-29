let cart = [];
const API_BASE = 'http://localhost:5000/api';

// 1. Load sản phẩm lên kệ hàng POS
async function loadPOS() {
    const res = await fetch(`${API_BASE}/products`);
    const products = await res.json();
    const shelf = document.getElementById('product-shelf');

    shelf.innerHTML = products.map(p => `
        <div onclick="addToCart(${p.id}, '${p.name}', ${p.price})" class="bg-white p-3 rounded-xl shadow cursor-pointer hover:shadow-lg">
            <img src="${p.thumbnail}" class="w-full h-24 object-cover rounded-md">
            <h4 class="mt-2 text-sm font-bold">${p.name}</h4>
            <p class="text-green-600 font-bold">${p.price.toLocaleString()}đ</p>
        </div>
    `).join('');
}

// 2. Thêm món & Tính tiền
function addToCart(id, name, price) {
    const item = cart.find(i => i.id === id);
    if (item) item.quantity++;
    else cart.push({ id, name, price, quantity: 1 });
    renderCart();
}

function renderCart() {
    const cartEl = document.getElementById('cart-items');
    let total = 0;
    cartEl.innerHTML = cart.map((item, idx) => {
        total += item.price * item.quantity;
        return `<div class="flex justify-between text-sm mb-2">
            <span>${item.name} x${item.quantity}</span>
            <span>${(item.price * item.quantity).toLocaleString()}đ</span>
        </div>`;
    }).join('');
    document.getElementById('cart-total').innerText = total.toLocaleString() + 'đ';
}

// 3. Xác nhận thanh toán & Gửi về Backend
async function processPayment() {
    if (cart.length === 0) return alert("Giỏ hàng trống!");
    
    const payload = {
        user_id: 1, // Khách lẻ
        items: cart,
        total_price: cart.reduce((s, i) => s + (i.price * i.quantity), 0)
    };

    const res = await fetch(`${API_BASE}/staff/pos/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (res.ok) {
        alert("Thanh toán thành công! Đang chuẩn bị in hóa đơn...");
        window.print(); // Mở hộp thoại in
        cart = [];
        renderCart();
    }
}