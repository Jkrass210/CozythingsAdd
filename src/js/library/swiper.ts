import Swiper from 'swiper';
import { A11y, Navigation, Autoplay, Pagination, EffectFade } from 'swiper/modules';
window.Swiper = Swiper;

export function initSwiper() {
    const sliders = document.querySelectorAll('.swiper-container');

    sliders.forEach((slider) => {
        if (!(slider instanceof HTMLElement)) return;

        let uniqueOptions = {};

        // --- PRODUCT START ---
        if (slider.classList.contains('product-start__swiper')) {
            uniqueOptions = {
                modules: [Navigation, A11y, Autoplay],
                a11y: true,
                slidesPerView: 1,
                autoHeight: true,
                navigation: {
                    nextEl: '.swiper-arrow-next',
                    prevEl: '.swiper-arrow-prev',
                },
                breakpoints: {
                    320: {
                        spaceBetween: 20,
                        slidesPerView: 1,
                    },
                    1240: {
                        spaceBetween: 20,
                        slidesPerView: 2,
                    }
                }
            };
        }

        // --- MAIN SLIDER ---
        if (slider.classList.contains('main-slider__swiper')) {
            const parent = slider.closest('.main-slider');
            const nextBtn = parent?.querySelector('.swiper-arrow-next');
            const prevBtn = parent?.querySelector('.swiper-arrow-prev');

            uniqueOptions = {
                modules: [Navigation, Autoplay, A11y],
                slidesPerView: 1,
                spaceBetween: 16,
                autoHeight: true,
                loop: false,
                a11y: true,

                navigation: {
                    nextEl: nextBtn,
                    prevEl: prevBtn
                },

                breakpoints: {
                    320: {
                        slidesPerView: 2,
                        spaceBetween: 8
                    },
                    700: {
                        slidesPerView: 3,
                        spaceBetween: 20
                    },
                    991: {
                        slidesPerView: 4,
                        spaceBetween: 20
                    },
                    1240: {
                        slidesPerView: 5,
                        spaceBetween: 20
                    }
                }
            };
        }

        if (slider.classList.contains('swiper-filter')) {
            const parent = slider.closest('.filter__top-line');
            const nextBtn = parent?.querySelector('.--prev');
            const prevBtn = parent?.querySelector('.--next');

            uniqueOptions = {
                modules: [Navigation, Autoplay, A11y],
                slidesPerView: "auto",
                spaceBetween: 8,
                //autoHeight: true,
                //a11y: true,
                slideToClickedSlide: true,
                navigation: {
                    nextEl: nextBtn,
                    prevEl: prevBtn
                },

                breakpoints: {
                    991: {
                        spaceBetween: 12
                    },
                }
            };
        }

        if (slider.classList.contains('swiper-card-product')) {
            const parent = slider.closest('.card-product__box-swiper');
            const pagi = parent?.querySelector('.swiper-card-product-pagination');
            uniqueOptions = {
                modules: [Navigation, Autoplay, A11y, Pagination, EffectFade],
                slidesPerView: 1,
                observer: true,
                observeParents: true,
                speed: 600,
                effect: 'fade',
                fadeEffect: {
                    crossFade: true
                },
                pagination: {
                    el: pagi,
                    clickable: true,
                },
                breakpoints: {
                    1241: {
                    allowTouchMove: false,
                    }
                },

                on: {
                    init(this: Swiper): void {
                        const paginationEl = this.pagination.el as HTMLElement | null;

                        if (!paginationEl) return;

                        const bullets = paginationEl.querySelectorAll<HTMLElement>('.swiper-pagination-bullet');

                        bullets.forEach((bullet: HTMLElement, index: number) => {
                        bullet.addEventListener('mouseenter', () => {
                            this.slideTo(index);
                        });
                        });
                    }
                }
            }
        }
        new Swiper(slider, uniqueOptions);
    });
}
