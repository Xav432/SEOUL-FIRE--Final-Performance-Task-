script.js
document.addEventListener("DOMContentLoaded", function () {
   const addButtons = document.querySelectorAll(".add-btn");
    const orderItems = document.getElementById("order-items");
    const subtotalElement = document.getElementById("subtotal");
    const totalElement = document.getElementById("total");
    const clearButton = document.getElementById("clear-btn");
    const checkoutButton = document.getElementById("checkout-btn");
  
    let cart = [];
   
    function formatPrice(price) {
        return "$" + price.toFixed(2);
    }
  
    addButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const menuItem = button.closest(".menu-item");
            const name = menuItem.dataset.name;
            const price = Number(menuItem.dataset.price);
            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });
            }
            updateCart();
        });
    });
    
    function updateCart() {
        orderItems.innerHTML = "";
        if (cart.length === 0) {
            orderItems.innerHTML =
                '<p class="empty-text">Your cart is empty</p>';
        }
        let subtotal = 0;
        cart.forEach(function (item, index) {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            const row = document.createElement("div");
            row.className = "order-item-row";
            const name = document.createElement("span");
            name.textContent =
                item.name + " x " + item.quantity;
            const price = document.createElement("span");
            price.textContent = formatPrice(itemTotal);
            const removeButton = document.createElement("button");
            removeButton.className = "remove-btn";
            removeButton.textContent = "×";
            removeButton.title = "Remove item";
            removeButton.addEventListener("click", function () {
                cart.splice(index, 1);
                updateCart();
            });
            row.appendChild(name);
            row.appendChild(price);
            row.appendChild(removeButton);
            orderItems.appendChild(row);
        });
        subtotalElement.textContent = formatPrice(subtotal);
        totalElement.textContent = formatPrice(subtotal);
    }
    
    clearButton.addEventListener("click", function () {
        if (cart.length === 0) {
            alert("Your order is already empty!");
            return;
        }
        cart = [];
        updateCart();
        alert("Your order has been cleared!");
    });
   
    checkoutButton.addEventListener("click", function () {
        if (cart.length === 0) {
            alert("Please add food or drinks to your order first!");
            return;
        }
        let total = cart.reduce(function (sum, item) {
            return sum + (item.price * item.quantity);
        }, 0);
        alert(
            "THANK YOU FOR ORDERING AT SEOUL FIRE!\n\n" +
            "Your Total: " + formatPrice(total) +
            "\n\n감사합니다!"
        );
        cart = [];
        updateCart();
    });
    // Initial cart display
    updateCart();
});