document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  const api = "https://68f8b266deff18f212b72478.mockapi.io/api/products";
  const container = document.getElementById("product-container");
  const cart_counter = document.getElementById("cart_count");
  const cart_like = document.getElementById("cart_like");


  let counter = 0;
  const addedProducts = new Set(); 

  cart_counter.textContent = counter;

  fetch(api)
    .then((res) => res.json())
    .then((data) => {
      container.innerHTML = "";

      data.forEach((item) => {
        const card = document.createElement("div");
        card.className = "flex flex-col items-center w-[300px]";
        card.style.boxShadow = "0 10px 30px 0 rgba(209, 213, 223, 0.5)";
        card.style.background = "#fff";

        card.innerHTML = `
          <div>
            <img src="${item.img}" alt="${item.title}" />
          </div>
          <div class="flex flex-col px-3 gap-3">
            <p class="product-title font-normal text-sm text-[#141821]">${
              item.title
            }</p>
            <div class="flex items-center justify-between">
              <div class="flex">
                <i class="fa-solid fa-star" style="color: #ffd43b"></i>
                <i class="fa-solid fa-star" style="color: #ffd43b"></i>
                <i class="fa-solid fa-star" style="color: #ffd43b"></i>
                <i class="fa-solid fa-star" style="color: #ffd43b"></i>
                <i class="fa-solid fa-star" style="color: #ffd43b"></i>
              </div>
              <p class="font-normal text-sm text-[#141821]">
                ${item.reviews || "0"} отзывов
              </p>
            </div>
            <p class="font-bold text-lg text-[#006bff]">${item.price} сум</p>
            <button class="w-full border border-solid border-[#fe7300] py-2">
              <p class="font-normal text-sm text-[#fe7300]">${
                item.installment || "316 500 сум x 6 мес"
              }</p>
            </button>
            <div class="flex items-center justify-between">
              <button class="buy-btn font-bold text-sm text-white bg-[#006bff] py-2 px-8 rounded-lg">
                Купить в один клик
              </button>
              <div class="cart-btn bg-[#00bfaf] rounded-lg p-2 flex items-center cursor-pointer">🛒</div>
            </div>
          </div>
        `;

        container.appendChild(card);
      });
      const buyButtons = document.querySelectorAll(".buy-btn, .cart-btn");

      buyButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const productCard = e.target.closest("div.flex.flex-col");
          const titleElement = productCard.querySelector(".product-title");
          const productTitle = titleElement
            ? titleElement.textContent.trim()
            : null;

          if (!productTitle) return;

          if (!addedProducts.has(productTitle)) {
            addedProducts.add(productTitle);
            counter++;
            cart_counter.textContent = counter;
          } else {
            alert("Bu mahsulot allaqachon savatchaga qo‘shilgan 🛒");
          }
        });
      });
    })
    .catch((err) => console.log("Xatolik:", err));
});
