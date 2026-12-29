export {};

declare global {
  interface Window {
    Notyf: any;
    Swiper: any;
    /** Отладка / вызов из консоли или внешних скриптов (main.js — module) */
    lazyLoadMedia: (root?: ParentNode) => void;
    addPreloadToLCP: () => void;
    initSwiper: (root?: ParentNode) => void;
    initFormValidation: () => void;
    initPhoneMask: (root?: ParentNode) => void;
  }

  /** inputmask подключается глобально вместе с jQuery */
  interface JQuery {
    inputmask(mask: string): JQuery;
  }
}
