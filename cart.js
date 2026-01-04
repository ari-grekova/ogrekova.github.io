// ===== COOKIES =====
function getCookieValue(cookieName) {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
        cookie = cookie.trim();
        if (cookie.startsWith(cookieName + '=')) {
            return cookie.substring(cookieName.length + 1);
        }
    }
    return '';
}

// ===== CART =====
let cart = [];

// Load cart from cookies
function loadCartFromCookies() {
    const cartCookie = getCookieValue('cart');
    if (cartCookie) {
        cart = JSON.parse(cartCookie);
    }
}

// Save cart to cookies
function saveCartToCookies() {
    document.cookie = `cart=${JSON.stringify(cart)}; max-age=${60 * 60 * 24 * 7}; path=/`;
}

// Render cart
function renderCart() {
    const list = document.getElementById("cartList");
    const totalSpan = document.getElementById("totalPrice");

    list.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        list.innerHTML = "<li>Cart is empty</li>";
        totalSpan.textContent = "0";
        return;
    }

    cart.forEach((item, index) => {
        total += item.price;

        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${item.name}</strong>
            ${item.size ? `(size: ${item.size})` : ""}
            — ${item.price} $
            <button onclick="removeFromCart(${index})">✖</button>
        `;

        list.appendChild(li);
    });

    totalSpan.textContent = total;
}

// Remove item
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCartToCookies();
    renderCart();
}

// Order button
document.getElementById("orderBtn").onclick = () => {
    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    alert("Order accepted!");
    cart = [];
    saveCartToCookies();
    renderCart();
};

// INIT
loadCartFromCookies();
renderCart();