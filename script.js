// ====== COOKIES ======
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

let cart = [];
function loadCartFromCookies() {
    const cartCookie = getCookieValue('cart');
    if (cartCookie) cart = JSON.parse(cartCookie);
}
function saveCartToCookies() {
    document.cookie = `cart=${JSON.stringify(cart)}; max-age=${60*60*24*7}; path=/`;
}
loadCartFromCookies();

// ====== VARIABLES ======
const productsContainer = document.getElementById("products");
const moreBtn = document.querySelector(".more-btn");
const LEFT_SCROLL = document.querySelector(".left-arrow");
const RIGHT_SCROLL = document.querySelector(".right-arrow");

let allProducts = [];
let offset = 0;
const LIMIT = 5; // скільки товарів показуємо за раз

// ====== RENDER FUNCTION ======
function renderProducts(list) {
    const slice = list.slice(offset, offset + LIMIT);
    slice.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <p>${product.name}</p>
            <p>${product.price}$</p>
            <button class="add-btn">Add</button>
        `;

        // Перехід на сторінку товару
        card.querySelector("img, p:first-child").addEventListener("click", () => {
            window.location.href = `item.html?id=${product.id}`;
        });

        // Додати у кошик
        card.querySelector(".add-btn").addEventListener("click", () => {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price
            });
            saveCartToCookies();
            alert(`${product.name} додано до кошика`);
        });

        productsContainer.appendChild(card);
    });

    offset += LIMIT;

    // Приховати кнопку, якщо більше нема товарів
    if (offset >= list.length) {
        moreBtn.style.display = "none";
    }
}

// ====== FETCH PRODUCTS ======
fetch("products.json")
    .then(res => res.json())
    .then(products => {
        allProducts = products; // зберігаємо всі продукти
        renderProducts(allProducts); // перші 10

        // Кнопка "See more"
        moreBtn.addEventListener("click", () => {
            renderProducts(allProducts);
        });
    })
    .catch(err => {
        productsContainer.innerHTML = "<p>Помилка завантаження товарів</p>";
        console.error(err);
    });

// ====== SCROLL BUTTONS ======
document.querySelector(".left-arrow").addEventListener("click", () => {
  productsContainer.scrollBy({ left: -300, behavior: "smooth" });
});

document.querySelector(".right-arrow").addEventListener("click", () => {
  productsContainer.scrollBy({ left: 300, behavior: "smooth" });
});

// ====== SEARCH ======
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) return;

        offset = 0; // починаємо знову з початку
        productsContainer.innerHTML = ""; // очищаємо
        const filtered = allProducts.filter(p => p.name.toLowerCase().includes(query));
        renderProducts(filtered);

        // Показати кнопку "See more" якщо є ще товари
        if (filtered.length > LIMIT) moreBtn.style.display = "block";
        else moreBtn.style.display = "none";
    });
}

// ====== HEADER BUTTONS ======
document.getElementById("cartBtn")?.addEventListener("click", () => {
    window.location.href = "cart.html";
});
document.getElementById("accountBtn")?.addEventListener("click", () => {
    alert("User account (demo)");
});
