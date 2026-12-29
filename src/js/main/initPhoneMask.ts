import $ from 'jquery';
import 'inputmask/dist/jquery.inputmask.js';

const PHONE_MASK_SELECTOR = '.mask-phone, .js-phone-mask';
const PHONE_MASK_INITED = 'data-phone-mask-inited';
const PHONE_MASK_PATTERN = '+7 (999) 999-99-99';

function collectPhoneMasks(root: ParentNode): HTMLElement[] {
  const isPhoneMask = (el: HTMLElement): boolean =>
    el.matches('.mask-phone') || el.matches('.js-phone-mask');

  if (root instanceof HTMLElement && isPhoneMask(root)) {
    return root.getAttribute(PHONE_MASK_INITED) === '1' ? [] : [root];
  }

  const scope =
    root instanceof Document ? root : root instanceof HTMLElement ? root : document;

  return Array.from(
    scope.querySelectorAll<HTMLElement>(
      `${PHONE_MASK_SELECTOR}:not([${PHONE_MASK_INITED}="1"])`,
    ),
  );
}

function applyPhoneMask(el: HTMLElement): void {
  $(el).inputmask(PHONE_MASK_PATTERN);
  el.setAttribute(PHONE_MASK_INITED, '1');
}

/**
 * Маска телефона для `.mask-phone` и `.js-phone-mask`.
 * Безопасно вызывать повторно после AJAX: уже инициализированные поля пропускаются.
 */
export function initPhoneMask(root: ParentNode = document): void {
  collectPhoneMasks(root).forEach(applyPhoneMask);
}

let observer: MutationObserver | null = null;

function scanAddedNode(node: Node): void {
  if (node instanceof HTMLElement) {
    initPhoneMask(node);
    return;
  }

  if (node instanceof DocumentFragment) {
    initPhoneMask(node);
  }
}

/**
 * Следит за DOM и подключает маску к новым полям (динамическая подгрузка).
 */
export function observePhoneMask(root: ParentNode = document.body): void {
  if (observer) return;

  const target =
    root instanceof Document ? root.body : root instanceof HTMLElement ? root : null;

  if (!target) return;

  observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach(scanAddedNode);
    }
  });

  observer.observe(target, { childList: true, subtree: true });
}
