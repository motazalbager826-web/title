let inventory = JSON.parse(localStorage.getItem("inventory")) || [];

// إضافة منتج جديد
function addProduct() {
    let name = document.getElementById("productName").value;
    let qty = parseInt(document.getElementById("productQty").value);
    let price = parseFloat(document.getElementById("productPrice").value);

    if (!name || isNaN(qty) || isNaN(price)) {
        alert("ادخل جميع البيانات بشكل صحيح");
        return;
    }

    let existing = inventory.find(p => p.name === name);
    if (existing) {
        alert("المنتج موجود بالفعل، استخدم التعديل لتغيير الكمية أو السعر");
        return;
    }

    inventory.push({ name, qty, price });
    saveAndRender();

    document.getElementById("productName").value = "";
    document.getElementById("productQty").value = "";
    document.getElementById("productPrice").value = "";
}

// حفظ LocalStorage وعرض
function saveAndRender() {
    localStorage.setItem("inventory", JSON.stringify(inventory));
    renderInventory();
}

// عرض المنتجات مع الفلترة
function renderInventory() {
    let tbody = document.getElementById("inventoryBody");
    tbody.innerHTML = "";

    let filterName = document.getElementById("filterName").value.toLowerCase();
    let filterQty = parseInt(document.getElementById("filterQty").value);

    inventory.forEach((item, index) => {
        if ((filterName && !item.name.toLowerCase().includes(filterName)) ||
            (!isNaN(filterQty) && item.qty != filterQty)) {
            return;
        }

        let alertText = item.qty < 5 ? "⚠ قليل" : "";
        tbody.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td>${item.price}</td>
                <td class="alert">${alertText}</td>
                <td><button onclick="editProduct(${index})">✏ تعديل</button></td>
                <td><button onclick="deleteProduct(${index})">❌ حذف</button></td>
            </tr>
        `;
    });
}

// تعديل منتج
function editProduct(index) {
    let item = inventory[index];
    let newName = prompt("اسم المنتج:", item.name);
    let newQty = prompt("الكمية:", item.qty);
    let newPrice = prompt("السعر:", item.price);

    if (newName && !isNaN(newQty) && !isNaN(newPrice)) {
        inventory[index] = {
            name: newName,
            qty: parseInt(newQty),
            price: parseFloat(newPrice)
        };
        saveAndRender();
    }
}

// حذف منتج
function deleteProduct(index) {
    if (confirm("هل تريد حذف هذا المنتج؟")) {
        inventory.splice(index, 1);
        saveAndRender();
    }
}

// طباعة قائمة المنتجات
function printInventory() {
    let printWindow = window.open("", "", "width=600,height=600");
    let html = `
    <html>
    <head><title>المخزن</title>
    <style>
        body { font-family: Arial; text-align: center; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #000; padding: 5px; }
    </style>
    </head>
    <body>
        <h2>قائمة المخزن</h2>
        <table>
            <tr>
                <th>المنتج</th>
                <th>الكمية</th>
                <th>السعر</th>
            </tr>
    `;

    inventory.forEach(item => {
        html += `<tr><td>${item.name}</td><td>${item.qty}</td><td>${item.price}</td></tr>`;
    });

    html += `</table></body></html>`;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
}

// تشغيل عند التحميل
renderInventory();
