// Отримуємо параметр категорії з URL
const params = new URLSearchParams(window.location.search);
const category = params.get("cat") || "outerwear";

// Масив для красивих назв категорій
const categoryNames = {
    bestsellers: "Bestsellers",
    shirts: "Shirts & Tops",
    outerwear: "Outerwear",
    tshirts: "T-shirts",
    pants: "Pants",
    accessories: "Accessories",
    crocs: "Crocs",
    hats: "Hats"
};

// Змінюємо заголовок під категорію
const title = document.querySelector(".title");
if (title) {
    title.textContent = categoryNames[category] || category;
    title.style.textAlign = "center"; // щоб був по центру
};

// Асинхронна функція для отримання продуктів
async function getProducts() {
    let response = await fetch("products.json");

    if (!response.ok) {
        throw new Error("Failed to load products.json");
    }

    let products = await response.json();
    return products;
}



const container = document.getElementById("products");

// Виклик функції
getProducts()
    .then(function (products) {

        // Фільтруємо по категорії
        const filtered = products.filter(function (product) {
            return product.category === category;
        });

        if (filtered.length === 0) {
            container.innerHTML = "<p>No products found</p>";
            return;
        }

        // Виводимо товари
        filtered.forEach(function (product) {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <p>${product.name}</p>
                <p>${product.price}$</p>
            `;

            card.addEventListener("click", function () {
                window.location.href = `item.html?id=${product.id}`;
            });

            container.appendChild(card);
        });
    })
    .catch(function (error) {
        container.innerHTML = "<p>Error loading products</p>";
        console.error(error);
    });

    // ===== SEARCH =====
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
        const query = searchInput.value.trim().toLowerCase();

        if (query === "") return;

        // простий пошук по назві
        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {
            const name = card.querySelector("p").textContent.toLowerCase();
            card.style.display = name.includes(query) ? "block" : "none";
        });
    });
}


//корзина
const cartBtn = document.getElementById("cartBtn");

if (cartBtn) {
    cartBtn.addEventListener("click", () => {
        window.location.href = "cart.html";
    });
}

//акк
const accountBtn = document.getElementById("accountBtn");

if (accountBtn) {
    accountBtn.addEventListener("click", () => {
        alert("User account (demo)");
    });
}