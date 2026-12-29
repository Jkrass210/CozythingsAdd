let clickBound = false;

function setTabs3Active(tab: Element, index: number): void {
  const btns = tab.querySelectorAll<HTMLButtonElement>('.js-tabs-3-btn');
  const boxes = tab.querySelectorAll<Element>('.js-tabs-3-box');

  if (!btns.length || !boxes.length) return;
  if (btns.length !== boxes.length + 1) return;

  btns.forEach((btn) => btn.classList.remove('active'));
  boxes.forEach((box) => box.classList.remove('active'));

  const activeBtn = btns[index];
  if (!activeBtn) return;

  activeBtn.classList.add('active');

  if (index === 0) {
    boxes.forEach((box) => box.classList.add('active'));
    return;
  }

  const activeBox = boxes[index - 1];
  if (activeBox) activeBox.classList.add('active');
}

export function initTabs3(): void {
  document.querySelectorAll<HTMLElement>('.js-tabs-3:not([data-tabs-3-inited])').forEach((tab) => {
    setTabs3Active(tab, 0);
    tab.setAttribute('data-tabs-3-inited', '');
  });

  if (clickBound) return;
  clickBound = true;

  document.addEventListener('click', (event: MouseEvent) => {
    const target = event.target as Element | null;
    if (!target) return;

    const btn = target.closest<HTMLButtonElement>('.js-tabs-3-btn');
    if (!btn) return;

    const tab = btn.closest<HTMLElement>('.js-tabs-3');
    if (!tab) return;

    const btns = tab.querySelectorAll<HTMLButtonElement>('.js-tabs-3-btn');
    const index = Array.from(btns).indexOf(btn);
    if (index === -1) return;

    setTabs3Active(tab, index);
  });
}
