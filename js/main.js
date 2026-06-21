/* ===================================
   WEBSITE CAFE DEMO
   MAIN.JS - PHẦN 1
=================================== */


/* ===================================
   SLIDER AUTO
=================================== */

const slides =
    document.querySelectorAll(".slide");

let currentSlide = 0;

function nextSlide() {

    if (slides.length === 0) return;

    slides[currentSlide]
        .classList.remove("active");

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    slides[currentSlide]
        .classList.add("active");

}

if (slides.length > 0) {

    setInterval(nextSlide, 4000);

}


/* ===================================
   BACK TO TOP
=================================== */

const topBtn =
    document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* ===================================
   LOADING SCREEN
=================================== */

window.addEventListener("load", () => {

    const loader =
        document.querySelector(".loader");

    if (loader) {

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }

});


/* ===================================
   FORMAT MONEY
=================================== */

function formatMoney(number) {

    return number.toLocaleString("vi-VN") + "đ";

}


/* ===================================
   WEBSITE READY
=================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log(
            "Highlands Coffee Demo Ready!"
        );

    }
);
/* ===================================
   MAIN.JS - PHẦN 2
   GIỎ HÀNG
=================================== */


/* ===================================
   GET CART
=================================== */

function getCart() {

    return JSON.parse(
        localStorage.getItem("cart")
    ) || [];

}


/* ===================================
   SAVE CART
=================================== */

function saveCart(cart) {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


/* ===================================
   ADD TO CART
=================================== */

function addToCart(name, price, button) {

    const isLoggedIn =
        localStorage.getItem(
            "isLoggedIn"
        );

    if (isLoggedIn !== "true") {

        alert(
            "Vui lòng đăng nhập để đặt món!"
        );

        window.location.href =
            "login.html";

        return;
    }

    const card =
        button.closest(".card");

    const sizeSelect =
    card.querySelector(".size");

    const sizePrice =
        parseInt(sizeSelect.value);

    const sizeText =
        sizeSelect.options[
            sizeSelect.selectedIndex
        ].text;

    const qty =
        parseInt(
            card.querySelector(".qty").value
        );

    const cart =
        getCart();

    cart.push({

    name: name,

    price: price + sizePrice,

    basePrice: price,

    size: sizeText,

    qty: qty

    });

    saveCart(cart);

    alert(
        "Đã thêm vào món đã đặt!"
    );

}

/* ===================================
   LOAD ORDERS
=================================== */

function loadOrders() {

    const cartItems =
        document.getElementById(
            "cartItems"
        );

    const totalPrice =
        document.getElementById(
            "totalPrice"
        );

    if (!cartItems) return;

    const cart = getCart();

    let html = "";

    let total = 0;

    cart.forEach((item, index) => {

        const subtotal =
            item.price * item.qty;

        total += subtotal;

        html += `

        <tr>

            <td>${item.name}</td>

            <td>${formatMoney(item.price)}</td>

            <td>${item.size}</td>

            <td>${item.qty}</td>

            <td>${formatMoney(subtotal)}</td>

            <td>

                <button
                    class="delete-btn"
                    onclick="removeItem(${index})">

                    Xóa

                </button>

            </td>

        </tr>

        `;

    });

    cartItems.innerHTML = html;

    if (totalPrice) {

        totalPrice.innerHTML =
            "Tổng tiền: " +
            formatMoney(total);

    }

}


/* ===================================
   CLEAR CART
=================================== */

function clearCart() {

    localStorage.removeItem(
        "cart"
    );

    loadOrders();

}

/* ===================================
   REMOVE ITEM
=================================== */

function removeItem(index) {

    if (
        confirm(
            "Bạn có chắc muốn xóa món này?"
        )
    ) {

        const cart =
            getCart();

        cart.splice(index, 1);

        saveCart(cart);

        loadOrders();

    }

}

/* ===================================
   AUTO LOAD ORDER PAGE
=================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadOrders();

    }
);


/* ===================================
   QR PAYMENT
=================================== */

function toggleQR() {

    const payment =
        document.getElementById(
            "payment"
        );

    const qrBox =
        document.getElementById(
            "qrBox"
        );

    if (!payment || !qrBox) return;

    if (payment.value === "bank") {

        qrBox.style.display =
            "block";

    } else {

        qrBox.style.display =
            "none";

    }

}


/* ===================================
   CHECKOUT
=================================== */

function checkout() {

    const name =
        document.getElementById(
            "name"
        )?.value;

    const phone =
        document.getElementById(
            "phone"
        )?.value;

    const address =
        document.getElementById(
            "address"
        )?.value;

    if (
        !name ||
        !phone ||
        !address
    ) {

        alert(
            "Vui lòng nhập đầy đủ thông tin!"
        );

        return;

    }

    alert(
        " Đặt hàng thành công!"
    );

    localStorage.removeItem(
        "cart"
    );

    window.location.href =
        "index.html";

}


/* ===================================
   REGISTER
=================================== */

function register() {

    const fullname =
        document.getElementById(
            "fullname"
        ).value;

    const email =
        document.getElementById(
            "email"
        ).value;

    const password =
        document.getElementById(
            "password"
        ).value;

    const confirmPassword =
        document.getElementById(
            "confirmPassword"
        ).value;

    if (
        fullname === "" ||
        email === "" ||
        password === ""
    ) {

        alert(
            "Vui lòng nhập đầy đủ thông tin!"
        );

        return;

    }

    if (
        password !==
        confirmPassword
    ) {

        alert(
            "Mật khẩu xác nhận không khớp!"
        );

        return;

    }

    const user = {

        fullname,
        email,
        password

    };

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    alert(
        "Đăng ký thành công!"
    );

    window.location.href =
        "login.html";

}


/* ===================================
   LOGIN
=================================== */

function login() {

    const email =
        document.getElementById(
            "email"
        ).value;

    const password =
        document.getElementById(
            "password"
        ).value;

    const user =
        JSON.parse(
            localStorage.getItem(
                "user"
            )
        );

    if (
        user &&
        email === user.email &&
        password === user.password
    ) {

        localStorage.setItem(
            "isLoggedIn",
            "true"
        );

        alert(
            "Đăng nhập thành công!"
        );

        window.location.href =
            "index.html";

    } else {

        alert(
            "Sai email hoặc mật khẩu!"
        );

    }

}


/* ===================================
   LOGOUT
=================================== */

function logout() {

    localStorage.removeItem(
        "isLoggedIn"
    );

    window.location.href =
        "index.html";

}


/* ===================================
   CHECK LOGIN
=================================== */

function isLoggedIn() {

    return (
        localStorage.getItem(
            "isLoggedIn"
        ) === "true"
    );

}

/* ===================================
   FORGOT PASSWORD
=================================== */

function forgotPassword() {

    const email =
        document.getElementById(
            "forgotEmail"
        ).value;

    if (email === "") {

        alert(
            "Vui lòng nhập email!"
        );

        return;

    }

    const user =
        JSON.parse(
            localStorage.getItem(
                "user"
            )
        );

    if (
        user &&
        user.email === email
    ) {

        alert(
            "Mật khẩu của bạn là: "
            + user.password
        );

    } else {

        alert(
            "Không tìm thấy tài khoản!"
        );

    }

}


/* ===================================
   GET USER
=================================== */

function getUser() {

    return JSON.parse(
        localStorage.getItem(
            "user"
        )
    );

}


/* ===================================
   SHOW USER INFO
=================================== */

function showUserInfo() {

    const userName =
        document.getElementById(
            "userName"
        );

    if (
        !userName ||
        !isLoggedIn()
    ) return;

    const user = getUser();

    if (user) {

        userName.innerHTML =
            user.fullname;

    }

}

showUserInfo();


/* ===================================
   CART COUNT
=================================== */

function updateCartCount() {

    const countElement =
        document.getElementById(
            "cartCount"
        );

    if (!countElement) return;

    const cart = getCart();

    countElement.innerHTML =
        cart.length;

}

updateCartCount();


/* ===================================
   SHOW LOGIN STATUS
=================================== */

function updateNavbar() {

    const loginBtn =
        document.getElementById(
            "loginBtn"
        );

    const userMenu =
        document.getElementById(
            "userMenu"
        );

    if (
        !loginBtn ||
        !userMenu
    ) return;

    if (isLoggedIn()) {

        loginBtn.style.display =
            "none";

        userMenu.style.display =
            "flex";

    } else {

        loginBtn.style.display =
            "block";

        userMenu.style.display =
            "none";

    }

}

updateNavbar();


/* ===================================
   DEMO AVATAR
=================================== */

function loadAvatar() {

    const avatar =
        document.getElementById(
            "avatar"
        );

    if (!avatar) return;

    avatar.src =
        "images/avatar.jpg";

}

loadAvatar();


/* ===================================
   PAGE INIT
=================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadOrders();

        updateCartCount();

        updateNavbar();

        showUserInfo();

        loadAvatar();

    }
);


/* ===================================
   END OF PROJECT
=================================== */

console.log(
    "Highlands Coffee Project Loaded!"
);