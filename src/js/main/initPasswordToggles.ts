const BLOCK = '.js-password';
const INPUT = '.js-password-input';
const BTN = '.js-password-eye';
const ICON_SHOW = '.js-password-eye-show';
const ICON_HIDE = '.js-password-eye-hide';

function isValidBlock(block: Element): boolean {
  return Boolean(
    block.querySelector<HTMLInputElement>(INPUT) &&
    block.querySelector<HTMLElement>(BTN) &&
    block.querySelector<HTMLElement>(ICON_SHOW) &&
    block.querySelector<HTMLElement>(ICON_HIDE),
  );
}

function setPasswordState(block: Element, isHidden: boolean): void {
  const input = block.querySelector<HTMLInputElement>(INPUT);
  const iconShow = block.querySelector<HTMLElement>(ICON_SHOW);
  const iconHide = block.querySelector<HTMLElement>(ICON_HIDE);

  if (input && iconShow && iconHide) {
    input.type = isHidden ? 'password' : 'text';
    iconShow.classList.toggle('active', isHidden);
    iconHide.classList.toggle('active', !isHidden);
  }
}

function onDocumentClick(e: MouseEvent): void {
  const target = e.target as Element | null;
  if (!target) return;

  const btn = target.closest(BTN);
  if (!btn) return;

  // Prevent default action if the button is inside a form to stop form submission
  e.preventDefault();

  const block = btn.closest(BLOCK);
  if (!block || !isValidBlock(block)) return;

  const input = block.querySelector<HTMLInputElement>(INPUT);
  if (input) {
    setPasswordState(block, input.type === 'text');
  }
}

let isInit = false;

export function initPasswordToggles(): void {
  if (isInit) return;
  isInit = true;

  document.addEventListener('click', onDocumentClick);
}
