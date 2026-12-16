// Homepage behaviour, delegated from the document: copy buttons ([data-copy])
// and tab groups ([data-tabs] holding [data-tab] buttons and [data-panel]s).

function selectTab(tab: HTMLElement) {
  const root = tab.closest("[data-tabs]")!;
  root.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b === tab)));
  root.querySelectorAll<HTMLElement>("[data-panel]").forEach((p) => {
    p.hidden = p.dataset.panel !== tab.dataset.tab;
  });
}

const copyTimers = new WeakMap<Element, number>();

document.addEventListener("click", async (e) => {
  const target = e.target as HTMLElement;
  const copy = target.closest<HTMLElement>("[data-copy]");
  if (copy) {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy!);
    } catch {
      return;
    }
    copy.setAttribute("data-copied", "");
    clearTimeout(copyTimers.get(copy));
    copyTimers.set(copy, window.setTimeout(() => copy.removeAttribute("data-copied"), 1600));
    return;
  }
  const tab = target.closest<HTMLElement>("[data-tabs] [data-tab]");
  if (tab) selectTab(tab);
});

document.addEventListener("keydown", (e) => {
  const tab = (e.target as HTMLElement).closest<HTMLElement>("[data-tabs] [data-tab]");
  if (!tab || !/^Arrow(Right|Left|Down|Up)$/.test(e.key)) return;
  e.preventDefault();
  const tabs = [...tab.closest("[data-tabs]")!.querySelectorAll<HTMLElement>("[data-tab]")];
  const forward = e.key === "ArrowRight" || e.key === "ArrowDown";
  const next = tabs[(tabs.indexOf(tab) + (forward ? 1 : tabs.length - 1)) % tabs.length];
  next.focus();
  selectTab(next);
});
