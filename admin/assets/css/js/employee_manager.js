async function loadEmployees() {
    const res = await fetch(`${API_ADMIN}/employees`);
    const emps = await res.json();
    const table = document.getElementById('employee-list');

    table.innerHTML = emps.map(e => `
        <tr class="hover:bg-gray-50 border-b">
            <td class="p-4 font-medium">${e.name}</td>
            <td class="p-4 text-blue-600">${e.position}</td>
            <td class="p-4">${e.shift_name}</td>
            <td class="p-4 font-bold text-green-700">${e.salary.toLocaleString()}đ</td>
            <td class="p-4 text-right">
                <button onclick="openEditModal(${e.id})" class="bg-gray-200 px-3 py-1 rounded">Sửa</button>
            </td>
        </tr>
    `).join('');
}