
const API = "/api/products";

// Load all products
async function loadProducts() {

    const productList = document.getElementById("productList");

    try {

        const response = await fetch(API);
        const products = await response.json();

        productList.innerHTML = "";

        products.forEach(product => {

            const card = document.createElement("div");
            card.className = "product-card";

            const image = document.createElement("img");
            image.src = product.image || "https://placehold.co/300x200";
            image.alt = product.name;

            const name = document.createElement("h3");
            name.textContent = product.name;

            const price = document.createElement("p");
            price.textContent = "Price: ₹" + product.price;

            const description = document.createElement("p");
            description.textContent = product.description;

            const stock = document.createElement("p");
            stock.textContent = "Available: " + product.stock;

            const button = document.createElement("button");
            button.textContent = "Add to Cart";

            button.disabled = product.stock <= 0;
            button.onclick = () => addToCart(product);

            card.append(image, name, price, description, stock, button);

            productList.appendChild(card);

        });

    } catch (error) {

        productList.textContent = "Unable to load products.";

        console.log(error);

    }
}

// Shopping cart
let cart = [];

function addToCart(product) {

    const existing = cart.find(
        item => item.productId === product._id
    );

    if (existing) {
        if (existing.quantity >= product.stock) {
            alert("Maximum available stock reached!");
            return;
        }
        existing.quantity++;
    } else {
        cart.push({
            productId: product._id,
            name: product.name,
            price: product.price,
            stock: product.stock,
            quantity: 1
        });
    }

    displayCart();
}

// Display cart
function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        const details = document.createElement("p");
        details.textContent =
            `${item.name} - ₹${item.price} × ${item.quantity}`;

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = () => {
            cart.splice(index, 1);
            displayCart();
        };

        div.append(details, remove);
        cartItems.appendChild(div);

    });

    document.getElementById("cartTotal").textContent =
        "Total: ₹" + total;
}

// Add or update product through seller panel
document.getElementById("productForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const id = document.getElementById("productId").value;

        const product = {
            name: document.getElementById("name").value,
            price: Number(document.getElementById("price").value),
            description: document.getElementById("description").value,
            image: document.getElementById("image").value,
            category: document.getElementById("category").value,
            stock: Number(document.getElementById("stock").value)
        };

        try {

            const response = await fetch(
                id ? `${API}/${id}` : API,
                {
                    method: id ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(product)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to save product");
            }

            alert("Product saved successfully!");

            event.target.reset();
            document.getElementById("productId").value = "";

            loadProducts();

        } catch (error) {

            alert(error.message);

        }
    }
);

// Display successful orders
async function loadOrders() {

    const orderList = document.getElementById("orderList");

    try {

        const response = await fetch("/api/orders");
        const orders = await response.json();

        orderList.innerHTML = "";

        orders
            .filter(order => order.paymentStatus === "Successful")
            .forEach(order => {

                const div = document.createElement("div");
                div.className = "order-card";

                const heading = document.createElement("h3");
                heading.textContent = "Order ID: " + order._id;

                const amount = document.createElement("p");
                amount.textContent = "Total: ₹" + order.totalAmount;

                const status = document.createElement("p");
                status.textContent = "Payment: " + order.paymentStatus;

                div.append(heading, amount, status);
                orderList.appendChild(div);

            });

    } catch (error) {

        orderList.textContent = "Unable to load orders.";

    }
}

// Checkout with demo payment
document.getElementById("checkoutBtn").addEventListener(
    "click",
    async function() {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const confirmed = confirm(
            "Proceed with demo payment?"
        );

        if (!confirmed) return;

        try {

            const response = await fetch("/api/orders/checkout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    items: cart.map(item => ({
                        productId: item.productId,
                        quantity: item.quantity
                    }))
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            alert("Demo payment successful! Your order is placed.");

            cart = [];

            displayCart();
            loadProducts();
            loadOrders();

        } catch (error) {

            alert(error.message);

        }

    }
);

// Initial page loading
loadProducts();
displayCart();
loadOrders();
