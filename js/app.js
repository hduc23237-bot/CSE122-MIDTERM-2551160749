// Bài thi CSE122: viết JavaScript tại đây.
const products = {
    gym:  { name: "Gói Gym Cơ bản", price: 699000, image: "images/item-01.jpg" },
    yoga: { name: "Gói Yoga Thư giãn", price: 799000, image: "images/item-02.jpg" },
    pt:   { name: "Gói PT Cá nhân", price: 1990000, image: "images/item-03.jpg" }
};

let cart = [];

document.querySelectorAll(".add-btn").forEach(btn => {
    btn.onclick = () => {
        const id = btn.dataset.id;
        const item = cart.find(i => i.id === id);

        if (item) item.months++;
        else cart.push({ id, months: 1 });

        renderCart();
    };
});

function renderCart() {
    const body = document.getElementById("cartBody");
    body.innerHTML = "";

    let total = 0;

    cart.forEach(i => {
        const p = products[i.id];
        const money = p.price * i.months;
        total += money;

        body.innerHTML += `
            <tr>
                <td>${p.name}</td>
                <td>${p.price.toLocaleString()} đ</td>
                <td>
                    <input type="number" min="1" value="${i.months}" class="form-control form-control-sm"
                        onchange="updateMonths('${i.id}', this.value)">
                </td>
                <td>${money.toLocaleString()} đ</td>
                <td><button class="btn btn-sm btn-outline-danger" onclick="removeItem('${i.id}')">X</button></td>
            </tr>
        `;
    });

    document.getElementById("grandTotal").innerText = total.toLocaleString() + " đ";
    document.getElementById("cart-num").innerText = cart.length;
}

function updateMonths(id, val) {
    const item = cart.find(i => i.id === id);
    item.months = Number(val);
    renderCart();
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    renderCart();
}

document.getElementById("clearCart").onclick = () => {
    cart = [];
    renderCart();
};

document.getElementById("checkoutForm").onsubmit = e => {
    e.preventDefault();

    const name  = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const msg   = document.getElementById("formMessage");

    let ok = true;

    if (!name.value.trim()) { name.classList.add("is-invalid"); ok = false; }
    else name.classList.remove("is-invalid");

    if (!email.value.includes("@")) { email.classList.add("is-invalid"); ok = false; }
    else email.classList.remove("is-invalid");

    if (!/^\d{10}$/.test(phone.value)) { phone.classList.add("is-invalid"); ok = false; }
    else phone.classList.remove("is-invalid");

    if (!ok) {
        msg.innerHTML = "<p class='text-danger'>Vui lòng kiểm tra thông tin.</p>";
        return;
    }

    msg.innerHTML = "<p class='text-success'>Đăng ký thành công!</p>";
};