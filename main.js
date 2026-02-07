class Header {
  constructor() {
    this.MENU = document.querySelector(".header__menu");
    this.OPEN_BTN = document.querySelector(".header__open");

    this.init();
  }

  init() {
    this.on();
  }

  on() {
    this.OPEN_BTN.addEventListener("click", () => {
      this.MENU.classList.toggle("header__menu--active");
      this.OPEN_BTN.classList.toggle("header__open--active");
    });
  }
}

new Header();

const swiper = new Swiper(".reviews__slider", {
  slidesPerView: 1,
  spaceBetween: 0,
  loop: true,

  navigation: {
    nextEl: ".reviews__slider-next",
    prevEl: ".reviews__slider-prev",
  },

  breakpoints: {
    // when window width is >= 720px
    720: {
      slidesPerView: 2,
      spaceBetween: 20,
    },

    1200: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
  },
});
