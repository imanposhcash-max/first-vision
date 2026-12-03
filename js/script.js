"use strict";
const imgEls = document.querySelectorAll(".slider>img");
const rightEl = document.querySelector(".left");
const leftEl = document.querySelector(".right ");
console.log(leftEl, rightEl);
let currentIndex = 0;
rightEl.addEventListener("click", () => {
  imgEls[currentIndex].classList.remove("active");
  console.log(imgEls[currentIndex]);
  currentIndex++;
  if (currentIndex == imgEls.length - 1) {
    currentIndex = 0;
  }
  imgEls[currentIndex].classList.add("active");
});
leftEl.addEventListener("click", () => {
  imgEls[currentIndex].classList.remove("active");
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = imgEls.length - 1;
  }
  imgEls[currentIndex].classList.add("active");
});
const divEl = document.querySelector(".card");
fetch(
  "https://www.khanoumi.com/api/ntl/v1/products?cat_id=143&analytics_tag=CategoryPLP&page_size=72&ut=1f22b9fa-6a7f-4c8c-9ed7-bb881ca91698",
  {
    method: "GET",
    headers: {
      "content-type": "application/json",
    },
  },
)
  .then((res) => res.json())
  .then((data) => {
    data?.data?.products?.items?.map((cp) => {
      divEl.innerHTML += `<div class="cart">
      <img src=${cp?.imageUrl} alt=${cp?.nameFa}>
      <span>${cp?.brand?.nameFa}</span>
      <h3>${cp?.nameFa}</h3>
      <div class="price">
      <span class="discount">${cp?.basePrice?.toLocaleString("fa-IR")}</span><p>${cp?.discountPercent.toLocaleString("fa-IR")}٪</p>
      <span>${cp?.effectivePrice?.toLocaleString("fa-IR")} تومان</span>
      </div>
      </div>`;
    });
  })
  .catch((err) => console.log(err));
