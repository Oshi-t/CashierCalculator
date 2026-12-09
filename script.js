
// Store products and their prices
let products = [];

// Store purchased products
let cart = [];

// Add a new product
document.getElementById("addProductBtn").addEventListener("click", function() {
    let productName = document.getElementById("newProduct").value.trim();

    if (productName === "") {
        alert("Please enter a product name.");
        return;
    }

    // Check if product already exists
    let exists = products.some(function(product) {
        return product.name.toLowerCase() === productName.toLowerCase();
    });

    if (exists) {
        alert("This product already exists.");
        return;
    }

    products.push({
        name: productName,
        price: 0
    });

    updateProductMenus();

    document.getElementById("newProduct").value = "";

    alert("Product added successfully!");
});


// Update product dropdown menus
function updateProductMenus() {
    let adminMenu = document.getElementById("adminProduct");
    let checkoutMenu = document.getElementById("checkoutProduct");

    adminMenu.innerHTML = '<option value="">Select Product</option>';
    checkoutMenu.innerHTML = '<option value="">Select Product</option>';

    products.forEach(function(product, index) {
        let adminOption = document.createElement("option");
        adminOption.value = index;
        adminOption.textContent = product.name;

        adminMenu.appendChild(adminOption);

        let checkoutOption = document.createElement("option");
        checkoutOption.value = index;
        checkoutOption.textContent = product.name + " - $" + product.price.toFixed(2);

        checkoutMenu.appendChild(checkoutOption);
    });
}


// Set the price of a product
document.getElementById("setPriceBtn").addEventListener("click", function() {
    let selectedProduct = document.getElementById("adminProduct").value;
    let price = parseFloat(document.getElementById("productPrice").value);

    if (selectedProduct === "") {
        alert("Please select a product.");
        return;
    }

    if (isNaN(price) || price <= 0) {
        alert("Please enter a valid price greater than zero.");
        return;
    }

    products[selectedProduct].price = price;

    updateProductMenus();

    document.getElementById("adminProduct").value = selectedProduct;
    document.getElementById("productPrice").value = "";

    alert("Product price updated successfully!");
});


// Number buttons for selecting quantity
let numberButtons = document.querySelectorAll(".numberBtn");

numberButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        document.getElementById("unit").value = button.textContent;
    });
});


// Add product to shopping cart
document.getElementById("addToCartBtn").addEventListener("click", function() {
    let selectedProduct = document.getElementById("checkoutProduct").value;
    let quantity = parseInt(document.getElementById("unit").value);

    if (selectedProduct === "") {
        alert("Please select a product.");
        return;
    }

    if (quantity < 1 || quantity > 9) {
        alert("Please select a quantity between 1 and 9.");
        return;
    }

    let product = products[selectedProduct];

    if (product.price <= 0) {
        alert("Please set a price for this product first.");
        return;
    }

    let total = product.price * quantity;

    cart.push({
        name: product.name,
        price: product.price,
        quantity: quantity,
        total: total
    });

    updateCart();

    document.getElementById("unit").value = "0";
    document.getElementById("checkoutProduct").value = "";

    alert("Product added to cart!");
});


// Display shopping cart
function updateCart() {
    let cartList = document.getElementById("cartList");

    cartList.innerHTML = "";

    cart.forEach(function(item) {
        let listItem = document.createElement("li");

        listItem.textContent =
            item.name + " x " + item.quantity +
            " = $" + item.total.toFixed(2);

        cartList.appendChild(listItem);
    });
}


// Pay and generate receipt
document.getElementById("payBtn").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    let subtotal = 0;

    cart.forEach(function(item) {
        subtotal += item.total;
    });

    let tax = subtotal * 0.05;
    let grandTotal = subtotal + tax;

    let receipt = document.getElementById("receipt");

    let receiptHTML = `
        <h3>Cashier Calculator Receipt</h3>
        <p>${new Date().toLocaleString()}</p>
        <hr>
        <table style="width:100%; text-align:left;">
            <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
            </tr>
    `;

    cart.forEach(function(item) {
        receiptHTML += `
            <tr>
                <td>${item.name}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>$${item.total.toFixed(2)}</td>
            </tr>
        `;
    });

    receiptHTML += `
        </table>
        <hr>
        <p>Subtotal: $${subtotal.toFixed(2)}</p>
        <p>Tax (5%): $${tax.toFixed(2)}</p>
        <h3>Grand Total: $${grandTotal.toFixed(2)}</h3>
        <p>Thank you for shopping!</p>
    `;

    receipt.innerHTML = receiptHTML;

    alert("Payment successful!");
});


// Start a new transaction
document.getElementById("newTransactionBtn").addEventListener("click", function() {
    cart = [];

    updateCart();

    document.getElementById("unit").value = "0";
    document.getElementById("checkoutProduct").value = "";

    document.getElementById("receipt").innerHTML =
        "<p>No receipt available.</p>";

    alert("New transaction started!");
});
