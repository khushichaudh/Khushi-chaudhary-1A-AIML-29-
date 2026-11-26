
// Get product list element
const productList = document.getElementById("productList");

// Get form element
const productForm = document.getElementById("productForm");

// Function to display products
async function loadProducts() {

    try {

        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Unable to fetch products");
        }

        const products = await response.json();

        // Clear previous products
        productList.innerHTML = "";

        // Display each product
        products.forEach(product => {

            const card = document.createElement("div");

            card.className = "product-card";

            const name = document.createElement("h3");
            name.textContent = product.name;

            const id = document.createElement("p");
            id.textContent = "ID: " + product.id;

            const price = document.createElement("p");
            price.textContent = "Price: ₹" + product.price;

            const rating = document.createElement("p");
            rating.textContent = "Rating: " + product.rating + " / 5 ⭐";

            card.append(name, id, price, rating);

            productList.appendChild(card);

        });

    }

    catch (error) {

        productList.textContent =
            "Error loading products. Please try again.";

        console.log(error);

    }

}

// Add new product
productForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const product = {

        name: document.getElementById("name").value,

        price: Number(document.getElementById("price").value),

        rating: Number(document.getElementById("rating").value)

    };

    try {

        const response = await fetch("/api/products", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(product)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        alert("Product added successfully!");

        productForm.reset();

        // Refresh product list
        loadProducts();

    }

    catch (error) {

        alert(error.message);

    }

});

// Load products when page opens
loadProducts();
