
// 1. Accessing elements using DOM methods

let heading = document.getElementById("heading");

let products = document.getElementsByClassName("product");

let buttons = document.getElementsByTagName("button");

let message = document.querySelector("#message");

let allProducts = document.querySelectorAll(".product");


// 2. Modifying content and styles

heading.innerHTML = "Welcome to ShopEase!";

heading.style.color = "yellow";


// 3. Add products to cart

let cart = [];
let total = 0;

function addToCart(name, price) {

    cart.push({name, price});

    let list = document.getElementById("cartList");

    list.innerHTML = "";

    total = 0;

    for (let item of cart) {

        let li = document.createElement("li");

        li.innerHTML = item.name + " - Rs. " + item.price;

        list.appendChild(li);

        total = total + item.price;
    }

    document.getElementById("total").innerHTML =
    "Total Amount: Rs. " + total;

    message.innerHTML = name + " added to cart!";
}


// 4. Remove last product from cart

document.getElementById("removeBtn").addEventListener("click", function() {

    if (cart.length > 0) {

        let removed = cart.pop();

        message.innerHTML = removed.name + " removed from cart!";

        let list = document.getElementById("cartList");

        list.innerHTML = "";

        total = 0;

        for (let item of cart) {

            let li = document.createElement("li");

            li.innerHTML = item.name + " - Rs. " + item.price;

            list.appendChild(li);

            total = total + item.price;
        }

        document.getElementById("total").innerHTML =
        "Total Amount: Rs. " + total;

        if (cart.length === 0) {
            list.innerHTML = "<li>No products added yet.</li>";
        }

    } else {

        message.innerHTML = "Your cart is already empty!";
    }

});


// 5. Theme switching using click event

document.getElementById("themeBtn").addEventListener("click", function() {

    document.body.classList.toggle("dark");

});


// 6. Double click event - Change product image

document.getElementById("img1").addEventListener("dblclick", function() {

    this.src = "https://placehold.co/200x150?text=New+Headphones";

});


// 7. Mouseover and mouseout events

let mouseText = document.getElementById("mouseMessage");

mouseText.addEventListener("mouseover", function() {

    mouseText.innerHTML = "Thank you for visiting ShopEase!";

    mouseText.style.color = "blue";

});

mouseText.addEventListener("mouseout", function() {

    mouseText.innerHTML = "Move your mouse over this text.";

    mouseText.style.color = "black";

});


// 8. Keyboard events - keydown and keyup

let search = document.getElementById("search");

let keyText = document.getElementById("keyMessage");

search.addEventListener("keydown", function() {

    keyText.innerHTML = "You pressed a key!";

});

search.addEventListener("keyup", function() {

    keyText.innerHTML = "You released a key!";

});


// 9. Change event - Category selection

document.getElementById("category").addEventListener("change", function() {

    message.innerHTML = "Selected Category: " + this.value;

});


// 10. Form submission event

document.getElementById("feedbackForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("username").value;

    if (name === "") {

        message.innerHTML = "Please enter your name!";

    } else {

        message.innerHTML = "Thank you " + name + " for your feedback!";

    }

});


// 11. Live search using input event

search.addEventListener("keyup", function() {

    let value = search.value.toLowerCase();

    let names = document.getElementsByClassName("productName");

    let found = false;

    for (let i = 0; i < names.length; i++) {

        if (names[i].innerHTML.toLowerCase().includes(value)) {

            names[i].parentElement.style.display = "block";

            found = true;

        } else {

            names[i].parentElement.style.display = "none";

        }
    }

    if (value === "") {
        found = true;
    }

    document.getElementById("searchMessage").innerHTML =
    found ? "Search results updated." : "No product found.";

});


// 12. Create and append a new HTML element

document.getElementById("addBtn").addEventListener("click", function() {

    let newProduct = document.createElement("p");

    newProduct.innerHTML = "New Product Added Successfully!";

    newProduct.id = "newProduct";

    document.body.appendChild(newProduct);

});


// 13. Replace an existing HTML element

document.getElementById("replaceBtn").addEventListener("click", function() {

    let newHeading = document.createElement("h2");

    newHeading.innerHTML = "Enjoy Shopping with ShopEase!";

    heading.replaceWith(newHeading);

    heading = newHeading;

});


// 14. Dynamic navigation menu

function showMessage() {

    message.innerHTML = "Welcome to ShopEase Home Page!";

}

function showProducts() {

    message.innerHTML = "Explore our latest products!";

}

function showCart() {

    message.innerHTML = "Your cart contains " + cart.length + " products.";

}

