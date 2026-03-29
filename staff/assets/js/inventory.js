async function updateStock(productId, newStock) {
    try {
        const response = await fetch(`${API_URL}/staff/products/${productId}/stock`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ stock: newStock })
        });
        
        if (response.ok) {
            alert("Cập nhật kho thành công!");
        }
    } catch (error) {
        console.error("Lỗi cập nhật kho:", error);
    }
}