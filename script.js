const mainImage = document.getElementById("mainImage");
const thumbs = document.querySelectorAll(".thumb");

const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const quantity = document.getElementById("quantity");

const addCart = document.getElementById("addCart");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");

const cartCount = document.getElementById("cartCount");
const cartQty = document.getElementById("cartQty");
const cartTotal = document.getElementById("cartTotal");

const cartEmpty = document.getElementById("cartEmpty");
const cartContent = document.getElementById("cartContent");

const deleteCart = document.getElementById("deleteCart");

const toast = document.getElementById("toast");

const menuBtn = document.getElementById("menuBtn");
const closeMenu = document.getElementById("closeMenu");
const mobileMenu = document.getElementById("mobileMenu");
const overlay = document.getElementById("overlay");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

let count = 0;
let cart = 0;
let images = [
  "assets/img/image-product-1.jpg",
  "assets/img/image-product-2.jpg",
  "assets/img/image-product-3.jpg",
  "assets/img/image-product-4.jpg",
];

thumbs.forEach((item, index) => {
  item.addEventListener("click", () => {
    mainImage.src = images[index];

    mainImage.classList.remove("opacity-0");
  });
});

plus.onclick = () => {
  count++;

  quantity.innerText = count;
};

minus.onclick = () => {
  if (count > 0) {
    count--;

    quantity.innerText = count;
  }
};

addCart.onclick = () => {
  if (count === 0) {
    count = 1;

    quantity.innerText = 1;
  }

  cart = count;

  cartCount.innerText = cart;

  cartCount.classList.remove("hidden");

  cartQty.innerText = cart;

  cartTotal.innerText = "$" + cart * 125;

  cartEmpty.classList.add("hidden");

  cartContent.classList.remove("hidden");

  showToast();

  localStorage.setItem("cart", JSON.stringify(cart));
};

cartBtn.onclick = () => {
  cartDrawer.classList.toggle("hidden");
};

closeCart.onclick = () => {
  cartDrawer.classList.add("hidden");
};

deleteCart.onclick = () => {
  cart = 0;

  count = 0;

  quantity.innerText = 0;

  cartCount.classList.add("hidden");

  cartEmpty.classList.remove("hidden");

  cartContent.classList.add("hidden");

  localStorage.removeItem("cart");
};

function showToast() {
  toast.classList.remove("translate-y-32");

  setTimeout(() => {
    toast.classList.add("translate-y-32");
  }, 2000);
}

menuBtn.onclick = () => {
  mobileMenu.classList.remove("left-[-100%]");

  mobileMenu.classList.add("left-0");

  overlay.classList.remove("hidden");
};

function closeMobile() {
  mobileMenu.classList.add("left-[-100%]");

  mobileMenu.classList.remove("left-0");

  overlay.classList.add("hidden");
}

closeMenu.onclick = closeMobile;

overlay.onclick = closeMobile;

mainImage.onclick = () => {
  lightbox.classList.remove("hidden");

  lightbox.classList.add("flex");

  lightboxImage.src = mainImage.src;
};

closeLightbox.onclick = () => {
  lightbox.classList.add("hidden");

  lightbox.classList.remove("flex");
};

document.addEventListener("keydown", (e) => {
  let current = images.indexOf(mainImage.src);

  if (e.key === "ArrowRight") {
    current++;

    if (current >= images.length) current = 0;

    mainImage.src = images[current];
  }

  if (e.key === "ArrowLeft") {
    current--;

    if (current < 0) current = images.length - 1;

    mainImage.src = images[current];
  }

  if (e.key === "Escape") {
    lightbox.classList.add("hidden");

    lightbox.classList.remove("flex");
  }
});

let startX = 0;

mainImage.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

mainImage.addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) {
    let index = images.indexOf(mainImage.src);

    index++;

    if (index >= images.length) index = 0;

    mainImage.src = images[index];
  }

  if (endX - startX > 50) {
    let index = images.indexOf(mainImage.src);

    index--;

    if (index < 0) index = images.length - 1;

    mainImage.src = images[index];
  }
});

document.querySelectorAll(".productAdd").forEach((btn) => {
  btn.onclick = () => {
    cart++;

    cartCount.innerText = cart;

    cartCount.classList.remove("hidden");

    cartQty.innerText = cart;

    cartTotal.innerText = "$" + cart * 125;

    cartEmpty.classList.add("hidden");

    cartContent.classList.remove("hidden");

    showToast();
  };
});

window.onload = () => {
  let saved = localStorage.getItem("cart");

  if (saved) {
    cart = Number(saved);

    cartCount.innerText = cart;

    cartCount.classList.remove("hidden");

    cartQty.innerText = cart;

    cartTotal.innerText = "$" + cart * 125;

    cartEmpty.classList.add("hidden");

    cartContent.classList.remove("hidden");
  }
};
