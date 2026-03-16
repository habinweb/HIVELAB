const freshSwiper = new Swiper("#fresh-slide", {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 0,
  navigation: {
    nextEl: "#fresh-slide .swiper-button-next",
    prevEl: "#fresh-slide .swiper-button-prev",
  },
});

const deliverySwiper = new Swiper("#delivery-slide", {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 0,
  navigation: {
    nextEl: "#delivery-slide .swiper-button-next",
    prevEl: "#delivery-slide .swiper-button-prev",
  },
});
