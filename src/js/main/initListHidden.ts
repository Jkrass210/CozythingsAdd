const BOX = '.js-box-list-hidden';
const LIST = '.js-items-list-hidden';
const ITEM = '.js-item-list-hidden';
const BTN = '.js-btn-open-hidden';
const HIDE = 'hide';
const INITED = 'data-list-hidden-inited';
const VISIBLE_COUNT = 3;
const LABEL_COLLAPSE = 'скрыть';

function isValidBox(box: Element): boolean {
  const list = box.querySelector(LIST);
  if (!list) return false;

  return list.querySelectorAll(ITEM).length > VISIBLE_COUNT;
}

function expandLabel(count: number): string {
  return `Показать все`;
}

function setupBox(box: HTMLElement): void {
  if (box.getAttribute(INITED) === '1') return;
  if (!isValidBox(box)) return;

  const list = box.querySelector(LIST);
  if (!list) return;

  const items = list.querySelectorAll<HTMLElement>(ITEM);
  const hidden = Array.from(items).slice(VISIBLE_COUNT);

  box.setAttribute(INITED, '1');
  hidden.forEach(item => item.classList.add(HIDE));

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-open-hidden js-btn-open-hidden';
  btn.innerHTML = `${expandLabel(hidden.length)}<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M14.2422 9.83972L11.0009 13.0811L7.76044 9.84064" stroke="#6B5F5B" stroke-linecap="square"/></svg>`;
  box.appendChild(btn);
}

function onDocumentClick(e: MouseEvent): void {
  const target = e.target as Element | null;
  if (!target) return;

  const btn = target.closest<HTMLButtonElement>(BTN);
  if (!btn) return;

  e.preventDefault();

  const box = btn.closest(BOX);
  if (!box) return;

  const items = box.querySelectorAll<HTMLElement>(`${LIST} ${ITEM}`);
  const hidden = Array.from(items).slice(VISIBLE_COUNT);
  if (!hidden.length) return;

  const isExpanded = btn.classList.contains('active');

  if (isExpanded) {
    hidden.forEach(item => item.classList.add(HIDE));
    btn.classList.remove('active');
    btn.innerHTML = `${expandLabel(hidden.length)}<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M14.2422 9.83972L11.0009 13.0811L7.76044 9.84064" stroke="#6B5F5B" stroke-linecap="square"/></svg>`;
    return;
  }

  hidden.forEach(item => item.classList.remove(HIDE));
  btn.classList.add('active');
  btn.innerHTML = `${LABEL_COLLAPSE}<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M7.75781 12.1603L10.9991 8.91895L14.2396 12.1594" stroke="#6B5F5B" stroke-linecap="square"/></svg>`;
}

function collectBoxes(root: ParentNode): HTMLElement[] {
  if (root instanceof HTMLElement && root.matches(BOX)) {
    return [root];
  }

  const scope =
    root instanceof Document ? root : root instanceof HTMLElement ? root : document;

  return Array.from(scope.querySelectorAll<HTMLElement>(BOX));
}

let clickBound = false;
let observer: MutationObserver | null = null;

function scanAddedNode(node: Node): void {
  if (node instanceof HTMLElement) {
    initListHidden(node);
    return;
  }

  if (node instanceof DocumentFragment) {
    initListHidden(node);
  }
}

/**
 * Инициализация скрытых списков внутри `.js-box-list-hidden`.
 * Безопасно вызывать повторно после AJAX: обработанные блоки пропускаются.
 */
export function initListHidden(root: ParentNode = document): void {
  const boxes = collectBoxes(root);
  if (!boxes.length) return;

  boxes.forEach(setupBox);

  if (!clickBound) {
    clickBound = true;
    document.addEventListener('click', onDocumentClick);
  }
}

/**
 * Следит за DOM и инициализирует новые `.js-box-list-hidden` (динамическая подгрузка).
 */
export function observeListHidden(root: ParentNode = document.body): void {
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
