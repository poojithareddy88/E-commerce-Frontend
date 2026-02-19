const products = [
    { id: 1, name: "Headphones", price: 49.99, image: "https://th.bing.com/th/id/OIP.pgzU33CxcqL3NvDutVnJTgHaI0?w=163&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 2, name: "Smart Watch", price: 99.99, image: "https://th.bing.com/th/id/OIP.YmsD3Gih-BRWaETvycMp4wHaH4?w=174&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 3, name: "Shoes", price: 79.99, image: "https://th.bing.com/th/id/OIP.F2VcFOYhxjXEJsXWHsHnlAHaFM?w=248&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 4, name: "Backpack", price: 59.99, image: "https://th.bing.com/th/id/OIP.3MBu0GqcQTFCAQMciKCY9gHaJz?w=159&h=210&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 5, name: "Laptop", price: 899.99, image: "https://th.bing.com/th/id/OIP.EA_8YDK_jPYhgOQqc_q4TgHaF3?w=211&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 6, name: "Wireless Mouse", price: 29.99, image: "https://th.bing.com/th/id/OIP.4eC2GMOTy54rEoV8s9B88gHaHa?w=165&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 7, name: "Keyboard", price: 69.99, image: "https://th.bing.com/th/id/OIP.hRjqO3SQYtReehqnUZxKTgHaEP?w=289&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 8, name: "Phone Case", price: 19.99, image: "https://th.bing.com/th/id/OIP.k6AyqfHoNGs2ZP9WGr8tuQHaHa?w=198&h=198&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 9, name: "Sunglasses", price: 39.99, image: "https://th.bing.com/th/id/OIP.LeqpvfYJC2nVvxSSn5blBQHaD0?w=332&h=179&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 10, name: "Water Bottle", price: 24.99, image: "https://th.bing.com/th/id/OIP.8bLcsijYPkCaZZgA5fzDZQHaE_?w=319&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 11, name: "Tablet", price: 399.99, image: "https://th.bing.com/th/id/OIP.HgUTQ73ft7OuAIiO0qDNDQHaHa?w=177&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 12, name: "Bluetooth Speaker", price: 79.99, image: "https://th.bing.com/th/id/OIP.F2GttSLndMBfNAPti240hAHaHa?w=186&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 13, name: "Fitness Tracker", price: 129.99, image: "https://th.bing.com/th/id/OIP.85J1F2ki2godPVhVBmmmmAHaEK?w=300&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 14, name: "Camera", price: 549.99, image: "https://th.bing.com/th/id/OIP.YJfB27DBrpiA1U6q8RyajwHaF7?w=224&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 15, name: "Gaming Console", price: 499.99, image: "https://th.bing.com/th/id/OIP.oEaD2cqqZaE4SHb7S56sBwHaHa?w=170&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 16, name: "Desk Lamp", price: 34.99, image: "https://th.bing.com/th/id/OIP.mUu4l83NgUSJEwqmc-X_owHaHa?w=285&h=214&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 17, name: "USB Cable", price: 12.99, image: "https://th.bing.com/th/id/OIP.0JWg1yDe-Mf2GZ4aLMqKcQHaHa?w=191&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 18, name: "Power Bank", price: 44.99, image: "https://th.bing.com/th/id/OIP.grW__zFS1dh_IjbrxI34mAHaGv?w=206&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 19, name: "Webcam", price: 89.99, image: "https://th.bing.com/th/id/OIP._QeVAK9ByAGpLnUS-pJSCgHaHU?w=172&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 20, name: "Monitor", price: 299.99, image: "https://th.bing.com/th/id/OIP.EdJcoZM8lcxCxSltFiPPlgHaF-?w=246&h=198&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=30" },
    { id: 21, name: "Microphone", price: 119.99, image: "https://th.bing.com/th/id/OIP.HSp1FXfrrmXEw2qLNGVqtQHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 22, name: "Earbuds", price: 59.99, image: "https://th.bing.com/th/id/OIP.axRE9ybBhdcyB8h9dMDlzgHaII?w=160&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 23, name: "Phone Charger", price: 24.99, image: "https://th.bing.com/th/id/OIP.kwoL-37yPd0hSuOJR7R6VQHaH6?w=187&h=200&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 24, name: "Laptop Stand", price: 39.99, image: "https://th.bing.com/th/id/OIP.lSyztfgeiGG54hXe-JOm4QHaJO?w=157&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 25, name: "External Hard Drive", price: 89.99, image: "https://th.bing.com/th/id/OIP.Xic_OJ5_Jd-nLgkvAtoHPwHaE7?w=229&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 26, name: "Wireless Charger", price: 29.99, image: "https://th.bing.com/th/id/OIP.o_zxCgNvAUgnPI5hHI4NSAHaHa?w=183&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 27, name: "Smart Bulb", price: 19.99, image: "https://th.bing.com/th/id/OIP.c_kv9Ohf46V6TKxRFNXI0AHaHr?w=175&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 28, name: "Tripod", price: 49.99, image: "https://th.bing.com/th/id/OIP.MKp0ijhM0dDKWmu336vTXwHaJQ?w=158&h=198&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 29, name: "Screen Protector", price: 14.99, image: "https://th.bing.com/th/id/OIP.kdX5A5lpy1OypuADMIMYIwHaI-?w=164&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 30, name: "Laptop Bag", price: 54.99, image: "https://th.bing.com/th/id/OIP.s0Xw06XxeC5QSZ6AB6HcDwHaGc?w=195&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
];

let cart = [];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

function displayProducts() {
    productList.innerHTML = "";

    products.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        productList.appendChild(div);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <span>${item.name}</span>
            <input type="number" min="1" value="${item.quantity}" 
                onchange="changeQuantity(${item.id}, this.value)">
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
            <button onclick="removeFromCart(${item.id})">X</button>
        `;

        cartItems.appendChild(div);
    });

    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = count;
}

function changeQuantity(id, quantity) {
    const item = cart.find(p => p.id === id);
    item.quantity = parseInt(quantity);
    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

displayProducts();
