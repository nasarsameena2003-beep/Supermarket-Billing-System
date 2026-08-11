// ================================
// SUPERMARKET BILLING SYSTEM
// ================================

// Product Database

const products = [
    {
        id: 1,
        name: "Rice 5kg",
        price: 1250,
        icon: "🍚"
    },
    {
        id: 2,
        name: "Sugar 1kg",
        price: 250,
        icon: "🍬"
    },
    {
        id: 3,
        name: "Milk Powder 400g",
        price: 980,
        icon: "🥛"
    },
    {
        id: 4,
        name: "Tea 250g",
        price: 650,
        icon: "🍵"
    },
    {
        id: 5,
        name: "Bread",
        price: 180,
        icon: "🍞"
    },
    {
        id: 6,
        name: "Eggs 10 Pack",
        price: 600,
        icon: "🥚"
    },
    {
        id: 7,
        name: "Cooking Oil 1L",
        price: 850,
        icon: "🫗"
    },
    {
        id: 8,
        name: "Biscuits",
        price: 180,
        icon: "🍪"
    },
    {
        id: 9,
        name: "Chocolate",
        price: 350,
        icon: "🍫"
    },
    {
        id: 10,
        name: "Soap",
        price: 180,
        icon: "🧼"
    },
    {
        id: 11,
        name: "Shampoo",
        price: 750,
        icon: "🧴"
    },
    {
        id: 12,
        name: "Toothpaste",
        price: 420,
        icon: "🪥"
    }
];


// Shopping Cart

let cart = [];


// ================================
// PAGE INITIALIZATION
// ================================

document.addEventListener("DOMContentLoaded", function () {

    displayProducts();

    generateInvoiceNumber();

    updateDate();

    calculateTotal();
});


// ================================
// DISPLAY PRODUCTS
// ================================

function displayProducts() {

    const productList = document.getElementById("productList");

    const searchText =
        document.getElementById("searchProduct").value
        .toLowerCase();

    productList.innerHTML = "";

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchText)
    );

    if (filteredProducts.length === 0) {

        productList.innerHTML = `
            <p style="grid-column:1/-1;text-align:center;color:#888;">
                No products found
            </p>
        `;

        return;
    }

    filteredProducts.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-icon">
                ${product.icon}
            </div>

            <h3>${product.name}</h3>

            <div class="product-price">
                Rs. ${formatNumber(product.price)}
            </div>

            <button
                class="add-btn"
                onclick="addToCart(${product.id})"
            >
                + Add to Bill
            </button>
        `;

        productList.appendChild(card);
    });
}


// ================================
// ADD PRODUCT TO CART
// ================================

function addToCart(productId) {

    const product = products.find(
        product => product.id === productId
    );

    if (!product) {
        return;
    }

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    displayCart();

    calculateTotal();
}


// ================================
// DISPLAY CART
// ================================

function displayCart() {

    const cartTable =
        document.getElementById("cartTable");

    cartTable.innerHTML = "";

    if (cart.length === 0) {

        cartTable.innerHTML = `
            <tr>
                <td colspan="5" class="empty-cart">
                    No products added
                </td>
            </tr>
        `;

        return;
    }

    cart.forEach(item => {

        const row = document.createElement("tr");

        const itemTotal =
            item.price * item.quantity;

        row.innerHTML = `

            <td>
                ${item.icon} ${item.name}
            </td>

            <td>
                Rs. ${formatNumber(item.price)}
            </td>

            <td>

                <div class="quantity-control">

                    <button
                        onclick="changeQuantity(${item.id}, -1)"
                    >
                        −
                    </button>

                    <strong>
                        ${item.quantity}
                    </strong>

                    <button
                        onclick="changeQuantity(${item.id}, 1)"
                    >
                        +
                    </button>

                </div>

            </td>

            <td>
                Rs. ${formatNumber(itemTotal)}
            </td>

            <td>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${item.id})"
                >
                    ✕
                </button>

            </td>
        `;

        cartTable.appendChild(row);
    });
}


// ================================
// CHANGE QUANTITY
// ================================

function changeQuantity(productId, change) {

    const item = cart.find(
        product => product.id === productId
    );

    if (!item) {
        return;
    }

    item.quantity += change;

    if (item.quantity <= 0) {

        cart = cart.filter(
            product => product.id !== productId
        );

    }

    displayCart();

    calculateTotal();
}


// ================================
// REMOVE PRODUCT
// ================================

function removeFromCart(productId) {

    cart = cart.filter(
        product => product.id !== productId
    );

    displayCart();

    calculateTotal();
}


// ================================
// CALCULATE BILL
// ================================

function calculateTotal() {

    let subtotal = 0;

    cart.forEach(item => {

        subtotal +=
            item.price * item.quantity;

    });

    let discountPercent =
        parseFloat(
            document.getElementById("discount").value
        ) || 0;

    let taxPercent =
        parseFloat(
            document.getElementById("tax").value
        ) || 0;


    // Keep percentages within valid range

    discountPercent =
        Math.max(0, Math.min(100, discountPercent));

    taxPercent =
        Math.max(0, Math.min(100, taxPercent));


    const discountAmount =
        subtotal * discountPercent / 100;

    const afterDiscount =
        subtotal - discountAmount;

    const taxAmount =
        afterDiscount * taxPercent / 100;

    const grandTotal =
        afterDiscount + taxAmount;


    document.getElementById("subtotal").textContent =
        `Rs. ${formatNumber(subtotal)}`;

    document.getElementById("discountAmount").textContent =
        `Rs. ${formatNumber(discountAmount)}`;

    document.getElementById("taxAmount").textContent =
        `Rs. ${formatNumber(taxAmount)}`;

    document.getElementById("grandTotal").textContent =
        `Rs. ${formatNumber(grandTotal)}`;
}


// ================================
// CLEAR CART
// ================================

function clearCart() {

    if (cart.length === 0) {
        return;
    }

    const confirmation =
        confirm("Are you sure you want to clear the bill?");

    if (!confirmation) {
        return;
    }

    cart = [];

    document.getElementById("discount").value = 0;
    document.getElementById("tax").value = 0;

    displayCart();

    calculateTotal();
}


// ================================
// GENERATE INVOICE NUMBER
// ================================

function generateInvoiceNumber() {

    const number =
        Math.floor(
            100000 + Math.random() * 900000
        );

    document.getElementById("invoiceNumber")
        .textContent = "INV-" + number;
}


// ================================
// DATE AND TIME
// ================================

function updateDate() {

    const now = new Date();

    const dateString =
        now.toLocaleString();

    document.getElementById("currentDate")
        .textContent = dateString;
}


// ================================
// PRINT RECEIPT
// ================================

function printReceipt() {

    if (cart.length === 0) {

        alert("Please add at least one product to the bill.");

        return;
    }


    const customerName =
        document.getElementById("customerName")
            .value.trim();

    const customerPhone =
        document.getElementById("customerPhone")
            .value.trim();

    const paymentMethod =
        document.getElementById("paymentMethod")
            .value;


    // Calculate values

    let subtotal = 0;

    cart.forEach(item => {

        subtotal +=
            item.price * item.quantity;

    });


    const discountPercent =
        parseFloat(
            document.getElementById("discount").value
        ) || 0;

    const taxPercent =
        parseFloat(
            document.getElementById("tax").value
        ) || 0;


    const discountAmount =
        subtotal * discountPercent / 100;

    const afterDiscount =
        subtotal - discountAmount;

    const taxAmount =
        afterDiscount * taxPercent / 100;

    const grandTotal =
        afterDiscount + taxAmount;


    // Receipt details

    document.getElementById("receiptInvoice")
        .textContent =
        document.getElementById("invoiceNumber")
            .textContent;

    document.getElementById("receiptDate")
        .textContent =
        new Date().toLocaleString();

    document.getElementById("receiptCustomer")
        .textContent =
        customerName || "Walk-in Customer";

    document.getElementById("receiptPhone")
        .textContent =
        customerPhone || "-";


    // Receipt items

    const receiptItems =
        document.getElementById("receiptItems");

    receiptItems.innerHTML = "";


    cart.forEach(item => {

        const row =
            document.createElement("tr");

        const total =
            item.price * item.quantity;

        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>Rs. ${formatNumber(total)}</td>
        `;

        receiptItems.appendChild(row);
    });


    // Receipt totals

    document.getElementById("receiptSubtotal")
        .textContent =
        `Rs. ${formatNumber(subtotal)}`;

    document.getElementById("receiptDiscount")
        .textContent =
        `Rs. ${formatNumber(discountAmount)}`;

    document.getElementById("receiptTax")
        .textContent =
        `Rs. ${formatNumber(taxAmount)}`;

    document.getElementById("receiptGrandTotal")
        .textContent =
        `Rs. ${formatNumber(grandTotal)}`;

    document.getElementById("receiptPayment")
        .textContent =
        paymentMethod;


    // Open print dialog

    window.print();
}


// ================================
// FORMAT NUMBER
// ================================

function formatNumber(number) {

    return Number(number).toLocaleString(
        "en-US",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );
}