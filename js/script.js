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
