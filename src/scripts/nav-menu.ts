/**
 * 데스크톱 주 메뉴(site-nav.astro)의 하위 메뉴 열기/닫기.
 * 상위 항목 버튼 [data-nav-toggle] 의 aria-expanded 하나로 상태를 관리하고,
 * CSS 가 aria-expanded="true" 일 때 하위 메뉴를 보인다. 마우스 hover 는 CSS 만으로 열린다.
 */
const toggles = [...document.querySelectorAll<HTMLButtonElement>("[data-nav-toggle]")];
const setOpen = (b: HTMLButtonElement, open: boolean) =>
  b.setAttribute("aria-expanded", String(open));
const closeAll = (except?: HTMLButtonElement) =>
  toggles.forEach((b) => b !== except && setOpen(b, false));

toggles.forEach((b) => {
  b.addEventListener("click", () => {
    closeAll(b);
    setOpen(b, b.getAttribute("aria-expanded") !== "true");
  });
  // Tab 으로 이 항목(버튼 + 하위 링크) 밖으로 나가면 닫는다.
  const item = b.closest("[data-nav-item]");
  item?.addEventListener("focusout", (e) => {
    const next = (e as FocusEvent).relatedTarget as Node | null;
    if (!next || !item.contains(next)) setOpen(b, false);
  });
});

// 메뉴 바깥을 누르면 닫는다.
document.addEventListener("click", (e) => {
  if (!(e.target as Element).closest?.("[data-nav-item]")) closeAll();
});

// Esc: 닫고, 열려 있던 메뉴의 버튼으로 포커스를 돌려준다.
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const open = toggles.find((b) => b.getAttribute("aria-expanded") === "true");
  if (!open) return;
  closeAll();
  open.focus();
});
