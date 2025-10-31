const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
})

document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () =>{
  hamburger.classList.remove("active");
  navLinks.classList.remove("active");
}))

document.getElementById("year").textContent = new Date().getFullYear();

// ===================== SHOP PAGE SCRIPT =====================
document.addEventListener("DOMContentLoaded", () => {
  const productContainer = document.getElementById("products-container");
  const categoryButtons = document.querySelectorAll(".category-btn");

  // Sjekk at vi faktisk er på shop-siden (ellers kjør ikke koden)
  if (!productContainer) return;

  // ---------- 1. PRODUKTLISTE ----------
  const products = [
    { id: 1, name: "Ocean Blue Mug", price: "350 NOK", image: "../media/shop/shop-1.jpg", category: "mugs" },
    { id: 2, name: "Speckled Mug", price: "320 NOK", image: "../media/shop/shop-2.jpg", category: "mugs" },
    { id: 3, name: "Matte Bowl", price: "400 NOK", image: "../media/shop/shop-3.jpg", category: "bowls" },
    { id: 4, name: "Rustic Bowl", price: "390 NOK", image: "../media/shop/shop-4.jpg", category: "bowls" },
    { id: 5, name: "Classic Plate", price: "420 NOK", image: "../media/shop/shop-5.jpg", category: "plates" },
    { id: 6, name: "Wide Plate", price: "440 NOK", image: "../media/shop/shop-6.jpg", category: "plates" },
    { id: 7, name: "Tall Vase", price: "550 NOK", image: "../media/shop/shop-7.jpg", category: "vases" },
    { id: 8, name: "Mini Vase", price: "480 NOK", image: "../media/shop/shop-8.jpg", category: "vases" },
  ];

  // ---------- 2. GENERER PRODUKTER ----------
  function renderProducts(category = "all") {
    productContainer.innerHTML = "";

    const filtered =
      category === "all" ? products : products.filter(p => p.category === category);

    filtered.forEach(product => {
      const card = document.createElement("div");
      card.classList.add("product-card");
      card.setAttribute("data-category", product.category);

      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">${product.price}</p>
      `;
      productContainer.appendChild(card);
    });
  }

  // ---------- 3. FILTRERING ----------
  categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      categoryButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.dataset.category;
      renderProducts(category);
    });
  });

  // ---------- 4. VIS "ALL" SOM STANDARD ----------
  const defaultBtn = document.querySelector('.category-btn[data-category="all"]');
  if (defaultBtn) defaultBtn.classList.add("active");
  renderProducts("all");
});


// Show current year
document.getElementById("year").textContent = new Date().getFullYear();

// Booking form submission
const bookingForm = document.getElementById("booking-form");
const successMsg = document.getElementById("form-success");

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  successMsg.classList.remove("hidden");
  bookingForm.reset();

  // Smooth scroll to message
  successMsg.scrollIntoView({ behavior: "smooth" });
});


