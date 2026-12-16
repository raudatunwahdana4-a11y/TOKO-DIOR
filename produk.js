
const products = [
    // BAGS
    {id:1,name:"Lady Dior Bag",cat:"Bags",price:85000000,img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"},
    {id:2,name:"Dior Saddle Bag",cat:"Bags",price:72000000,img:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700"},
    {id:3,name:"Dior Book Tote",cat:"Bags",price:65000000,img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700"},
    {id:4,name:"Dior Toujours",cat:"Bags",price:58000000,img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"},

    // FASHION
    {id:5,name:"Dior Bar Jacket",cat:"Fashion",price:95000000,img:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700"},
    {id:6,name:"Dior Elegant Dress",cat:"Fashion",price:45000000,img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700"},
    {id:7,name:"Dior T-Shirt",cat:"Fashion",price:18000000,img:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700"},
    {id:8,name:"Dior Sweater",cat:"Fashion",price:32000000,img:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700"},

    // SHOES
    {id:9,name:"Dior B23 Sneakers",cat:"Shoes",price:18000000,img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"},
    {id:10,name:"Dior J'Adior Heels",cat:"Shoes",price:22000000,img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700"},
    {id:11,name:"Dior Sandals",cat:"Shoes",price:14000000,img:"https://images.unsplash.com/photo-1560343090-f0409e92791a?w=700"},
    {id:12,name:"Dior Sneakers",cat:"Shoes",price:16000000,img:"https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700"},

    // PERFUME
    {id:13,name:"Miss Dior Parfum",cat:"Perfume",price:2500000,img:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=700"},
    {id:14,name:"J'adore Eau de Parfum",cat:"Perfume",price:2800000,img:"https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700"},
    {id:15,name:"Dior Sauvage",cat:"Perfume",price:2400000,img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700"},
    {id:16,name:"Dior Homme",cat:"Perfume",price:2600000,img:"https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=700"},

    // BEAUTY
    {id:17,name:"Dior Addict Lipstick",cat:"Beauty",price:850000,img:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700"},
    {id:18,name:"Dior Lip Glow",cat:"Beauty",price:780000,img:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700"},
    {id:19,name:"Dior Forever Foundation",cat:"Beauty",price:1100000,img:"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=700"},
    {id:20,name:"Dior Eyeshadow Palette",cat:"Beauty",price:950000,img:"https://images.unsplash.com/photo-1631214524020-3c3a5c2f4a8b?w=700"},

    // SKINCARE
    {id:21,name:"Dior Capture Totale",cat:"Skincare",price:3200000,img:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"},
    {id:22,name:"Dior Prestige Cream",cat:"Skincare",price:6500000,img:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700"},
    {id:23,name:"Dior Hydra Life",cat:"Skincare",price:1800000,img:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700"},

    // JEWELRY
    {id:24,name:"Rose des Vents",cat:"Jewelry",price:28000000,img:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700"},
    {id:25,name:"Dior Tribales Earrings",cat:"Jewelry",price:12000000,img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700"},

    // ACCESSORIES
    {id:26,name:"Dior Sunglasses",cat:"Accessories",price:8500000,img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700"},
    {id:27,name:"Dior Silk Scarf",cat:"Accessories",price:9500000,img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=700"},
    {id:28,name:"Dior Watch",cat:"Accessories",price:35000000,img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700"}
];

let cart = JSON.parse(localStorage.getItem("diorCart") || "[]");
let currentCategory = "All";
let searchKeyword = "";

const list = document.getElementById("product-list");

function rupiah(number) {
    return "Rp " + number.toLocaleString("id-ID");
}

function saveCart() {
    localStorage.setItem("diorCart", JSON.stringify(cart));
}

// MENAMPILKAN PRODUK
function displayProducts() {
    const result = products.filter(item => {
        const matchCategory =
            currentCategory === "All" ||
            item.cat === currentCategory;

        const matchSearch =
            item.name.toLowerCase().includes(searchKeyword) ||
            item.cat.toLowerCase().includes(searchKeyword);

        return matchCategory && matchSearch;
    });

    list.innerHTML = "";

    document.getElementById("result-count").innerText =
        result.length + " PRODUCTS";

    if (result.length === 0) {
        list.innerHTML =
            '<div class="empty-message">Product not found. Try another search.</div>';
        return;
    }

    result.forEach(item => {
        list.innerHTML += `
            <div class="product-card">
                <div class="image-wrap">
                    <img
                        src="${item.img}"
                        alt="${item.name}"
                        loading="lazy"
                        onerror="this.src='https://placehold.co/500x600/f3f0e9/333?text=DIOR'">
                </div>

                <p class="product-category">${item.cat}</p>
                <h3>${item.name}</h3>
                <p class="product-price">${rupiah(item.price)}</p>

                <div class="product-actions">
                    <button onclick="addToBag(${item.id})">
                        ADD TO BAG
                    </button>

                    <button class="view-button"
                        onclick="showDetail(${item.id})">
                        DETAILS
                    </button>
                </div>
            </div>
        `;
    });
}

// FILTER KATEGORI
function filterProducts(category, button) {
    currentCategory = category;

    document.querySelectorAll(".filter").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    displayProducts();
}

// PENCARIAN
function searchProducts() {
    searchKeyword =
        document.getElementById("search").value.toLowerCase().trim();

    displayProducts();
}

// TAMBAH KERANJANG
function addToBag(id) {
    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            img: product.img,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    alert(product.name + " berhasil ditambahkan ke keranjang!");
}

// BUKA KERANJANG
function toggleCart() {
    document.getElementById("cart-panel")
        .classList.toggle("show");

    document.getElementById("overlay")
        .classList.toggle("show");
}

// UPDATE KERANJANG
function updateCart() {
    const items = document.getElementById("cart-items");

    items.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        items.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">

                <div class="cart-item-info">
                    <strong>${item.name}</strong>
                    <p>${rupiah(item.price)}</p>

                    <div class="quantity-control">
                        <button onclick="changeQuantity(${item.id},-1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id},1)">+</button>
                    </div>

                    <button class="remove-button"
                        onclick="removeItem(${item.id})">
                        REMOVE ITEM
                    </button>
                </div>
            </div>
        `;
    });

    if (cart.length === 0) {
        items.innerHTML =
            '<p style="text-align:center;padding:40px 0;color:#888;font-size:12px;">Your shopping bag is empty.</p>';
    }

    document.getElementById("bag-count").innerText = count;
    document.getElementById("cart-total").innerText = rupiah(total);
}

// TAMBAH DAN KURANG JUMLAH
function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
    updateCart();
}

// HAPUS BARANG
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    updateCart();
}

// DETAIL PRODUK
function showDetail(id) {
    const item = products.find(product => product.id === id);

    document.getElementById("detail-image").src = item.img;
    document.getElementById("detail-name").innerText = item.name;
    document.getElementById("detail-category").innerText = item.cat;
    document.getElementById("detail-price").innerText = rupiah(item.price);

    document.getElementById("detail-add").onclick = function() {
        addToBag(id);
        closeDetail();
    };

    document.getElementById("detail-overlay")
        .classList.add("show");
}

function closeDetail() {
    document.getElementById("detail-overlay")
        .classList.remove("show");
}

// CHECKOUT SIMULASI
function checkout() {
    if (cart.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    let message = "DIOR ONLINE SHOP\n\n";
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;

        message += item.name +
            " x " + item.quantity +
            " = " + rupiah(subtotal) + "\n";

        total += subtotal;
    });

    message += "\nTOTAL PEMBELIAN: " + rupiah(total);
    message += "\n\nIni adalah simulasi checkout website.";

    alert(message);
}

// TAMPILKAN DATA AWAL
displayProducts();
updateCart();
