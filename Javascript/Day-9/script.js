
// Product Data

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2499,
        image: "image/istockphoto-1372906882-612x612.jpg"
    },

    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 3999,
        image: "image/90207SM01_1.webp"
    },

    {
        id: 3,
        name: "Classic T-Shirt",
        category: "Fashion",
        price: 799,
        image: "image/images.jpg"
    },

    {
        id: 4,
        name: "Running Shoes",
        category: "Shoes",
        price: 2999,
        image: "image/photo-1542291026-7eec264c27ff.jpg"
    },

    {
        id: 5,
        name: "Leather Handbag",
        category: "Accessories",
        price: 1899,
        image: "image/pink-handbags_1203-7829.avif"
    },

    {
        id: 6,
        name: "Laptop",
        category: "Electronics",
        price: 45999,
        image: "image/photo-1496181133206-80ce9b88a853.jpg"
    },

    {
        id: 7,
        name: "Denim Jacket",
        category: "Fashion",
        price: 1999,
        image: "image/photo-1543076447-215ad9ba6923.jpg"
    },

    {
        id: 8,
        name: "Sports Sneakers",
        category: "Shoes",
        price: 2499,
        image: "image/photo-1549298916-b41d501d3772.jpg"
    },

    {
        id: 9,
        name: "Sunglasses",
        category: "Accessories",
        price: 999,
        image: "image/photo-1511499767150-a48a237f0083.jpg"
    },

    {
        id: 10,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 1599,
        image: "image/photo-1608043152269-423dbba4e7e1.jpg"
    },

    {
        id: 11,
        name: "Casual Shirt",
        category: "Fashion",
        price: 1299,
        image: "image/photo-1598033129183-c4f50c736f10.jpg"
    },

    {
        id: 12,
        name: "Luxury Watch",
        category: "Accessories",
        price: 4999,
        image: "image/photo-1524805444758-089113d48a6d.jpg"
    }

];

// Get HTML Elements

const productContainer = document.getElementById("productContainer");

const searchInput = document.getElementById("searchInput");

const clearBtn = document.getElementById("clearBtn");

const categoryButtons = document.querySelectorAll(".category-btn");

const productCount = document.getElementById("productCount");

const noProducts = document.getElementById("noProducts");

const resetBtn = document.getElementById("resetBtn");


// Default Category

let selectedCategory = "All";


// Display Products

function displayProducts(productList) {

    productContainer.innerHTML = "";

    productCount.textContent = productList.length + " Products Found";

    if (productList.length === 0) {

        noProducts.style.display = "block";

        productContainer.style.display = "none";

    } else {

        noProducts.style.display = "none";

        productContainer.style.display = "grid";

    }


    productList.forEach(function(product) {

        productContainer.innerHTML += `

            <div class="product-card">

                <div class="product-image">

                    <img src="${product.image}" alt="${product.name}">

                </div>

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star-half-stroke"></i>
                        <span>(4.5)</span>
                    </div>

                    <div class="product-bottom">

                        <span class="product-price">
                            ₹${product.price.toLocaleString("en-IN")}
                        </span>

                    </div>

                </div>

            </div>

        `;

    });

}


// Search and Category Filter

function filterProducts() {

    let searchValue = searchInput.value.toLowerCase();

    let filteredProducts = products.filter(function(product) {

        let matchesSearch = product.name.toLowerCase().includes(searchValue);

        let matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);

}


// Search Event

searchInput.addEventListener("input", function() {

    filterProducts();

});


// Category Filter

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        categoryButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        filterProducts();

    });

});


// Clear Button

clearBtn.addEventListener("click", function() {

    searchInput.value = "";

    selectedCategory = "All";

    categoryButtons.forEach(function(button) {

        button.classList.remove("active");

    });

    document.querySelector('[data-category="All"]').classList.add("active");

    filterProducts();

});


// Reset Button

resetBtn.addEventListener("click", function() {

    searchInput.value = "";

    selectedCategory = "All";

    categoryButtons.forEach(function(button) {

        button.classList.remove("active");

    });

    document.querySelector('[data-category="All"]').classList.add("active");

    filterProducts();

});


// Show All Products Initially

displayProducts(products);
