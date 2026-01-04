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
    if (cartCookie) {
        cart = JSON.parse(cartCookie);
    }
}

function saveCartToCookies() {
    document.cookie = `cart=${JSON.stringify(cart)}; max-age=${60 * 60 * 24 * 7}; path=/`;
}

loadCartFromCookies();






const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

fetch("products.json")
    .then(response => response.json())
    .then(products => {
        const product = products.find(p => p.id === productId);

        if (!product) {
            document.body.innerHTML = "<h2>Product not found</h2>";
            return;
        }

        // TITLE / PRICE
        document.getElementById("productTitle").textContent = product.name;
        document.getElementById("productPrice").textContent =
            `price: ${product.price}$`;

        // IMAGE
        const image = document.getElementById("productImage");
        image.src = product.image;
        image.alt = product.name;

        // SIZES
        const sizesBox = document.getElementById("sizes");
        let selectedSize = null;

        product.sizes.forEach(size => {
            const btn = document.createElement("button");
            btn.className = "size-btn";
            btn.textContent = size;

            btn.addEventListener("click", () => {
                document
                    .querySelectorAll(".size-btn")
                    .forEach(b => b.classList.remove("active"));

                btn.classList.add("active");
                selectedSize = size;
            });

            sizesBox.appendChild(btn);
        });

        // DETAILS
        const detailsBox = document.getElementById("detailsContent");
        product.details.forEach(text => {
            const p = document.createElement("p");
            p.textContent = "• " + text;
            detailsBox.appendChild(p);
        });

        const toggle = document.querySelector(".details-toggle");
        const arrow = document.querySelector(".arrow");

        toggle.addEventListener("click", () => {
            detailsBox.classList.toggle("open");
            arrow.classList.toggle("rotate");
        });

        // ADD BUTTON
        const addBtn = document.getElementById("addBtn");

        addBtn.addEventListener("click", () => {
            if (!selectedSize) {
                showTempMessage("Select size!", "#a33", addBtn);
                return;
            }

            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                size: selectedSize
            });

            saveCartToCookies();
            showTempMessage("Added", "#2f7d32", addBtn);
        });
    })
    .catch(error => {
        document.body.innerHTML = "<p>Error loading product</p>";
        console.error(error);
    });

function showTempMessage(text, color, btn) {
    const originalText = btn.textContent;
    const originalColor = btn.style.background;

    btn.textContent = text;
    btn.style.background = color;

    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = originalColor;
    }, 1800);
}




// Cart
const cartBtn = document.getElementById("cartBtn");
if (cartBtn) {
    cartBtn.addEventListener("click", () => {
        window.location.href = "cart.html";
    });
}

// Account
const accountBtn = document.getElementById("accountBtn");
if (accountBtn) {
    accountBtn.addEventListener("click", () => {
        alert("User account (demo)");
    });
}

// Search (перекидає на категорію з текстом)
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
        const q = searchInput.value.trim();
        if (q !== "") {
            window.location.href = `category.html?cat=outerwear&search=${q}`;
        }
    });
}