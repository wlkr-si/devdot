/**
 * devdot: a small floating circle that opens a menu of dev and preview tools.
 * It works on any web page. The page that mounts it decides who sees it; devdot never checks.
 */

export type Corner = 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';

export type Option = { id: string; label: string };

export type Item =
  /** Pick one of several (states, versions, users). Number keys and the arrow keys flip the first keyed switch. */
  | { type: 'switch'; label?: string; options: Option[]; value: string; onChange: (id: string) => void; keys?: boolean }
  /** Go somewhere. */
  | { type: 'link'; label: string; href: string; newTab?: boolean }
  /** Do something. */
  | { type: 'button'; label: string; onClick: () => void }
  /** A label and its value, read only. */
  | { type: 'info'; label: string; value: string }
  /** On and off. */
  | { type: 'toggle'; label: string; value: boolean; onChange: (on: boolean) => void }
  /** Anything else: draw into the given element. Return a cleanup function if needed. */
  | { type: 'custom'; label?: string; render: (el: HTMLElement) => void | (() => void) }
  | { type: 'divider' };

export type Config = {
  items: Item[];
  /** Separates remembered corner and hidden state between tools on the same site. */
  id?: string;
  /** Where the circle starts before the user drags it. */
  corner?: Corner;
  /** What the circle says on hover. */
  label?: string;
};

export type Devdot = {
  update: (config: Config) => void;
  open: () => void;
  close: () => void;
  destroy: () => void;
};

const EDGE = 16;
const SIZE = 40;
const DRAG_THRESHOLD = 4;
const corners: Corner[] = ['bottom-left', 'bottom-right', 'top-left', 'top-right'];

const css = `
:host { all: initial; }
* { box-sizing: border-box; }
.root {
  position: fixed; z-index: 2147483647; width: ${SIZE}px; height: ${SIZE}px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: 13px; line-height: 1;
  color: #fff; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.root[data-corner="bottom-left"] { left: ${EDGE}px; bottom: ${EDGE}px; }
.root[data-corner="bottom-right"] { right: ${EDGE}px; bottom: ${EDGE}px; }
.root[data-corner="top-left"] { left: ${EDGE}px; top: ${EDGE}px; }
.root[data-corner="top-right"] { right: ${EDGE}px; top: ${EDGE}px; }
.root[hidden] { display: none; }

.glass {
  background: rgba(10, 10, 10, 0.82);
  -webkit-backdrop-filter: blur(12px) saturate(1.4); backdrop-filter: blur(12px) saturate(1.4);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08) inset, 0 8px 24px rgba(0, 0, 0, 0.24), 0 2px 6px rgba(0, 0, 0, 0.12);
}

.dot {
  position: absolute; inset: 0; display: grid; place-items: center; width: ${SIZE}px; height: ${SIZE}px;
  padding: 0; border: 0; border-radius: 999px; color: #fff; font: inherit; font-weight: 600; cursor: pointer;
  touch-action: none; transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dot:active { transform: scale(0.94); }
.dot:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.4); outline-offset: 2px; }
.dot[data-dragging] { cursor: grabbing; transition: none; }
.dot[data-settling] { transition: transform 300ms cubic-bezier(0.23, 1, 0.32, 1); }
.mark { width: 8px; height: 8px; border-radius: 999px; background: #fff; }

.menu {
  position: absolute; width: 248px; max-height: min(480px, calc(100vh - ${SIZE + EDGE * 2 + 8}px)); overflow: auto;
  padding: 4px; border-radius: 14px; opacity: 0; transform: scale(0.96); pointer-events: none;
  transition: opacity 150ms ease-out, transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
}
.menu[data-open] { opacity: 1; transform: scale(1); pointer-events: auto; }
.root[data-corner^="bottom"] .menu { bottom: ${SIZE + 8}px; }
.root[data-corner^="top"] .menu { top: ${SIZE + 8}px; }
.root[data-corner$="left"] .menu { left: 0; }
.root[data-corner$="right"] .menu { right: 0; }
.root[data-corner="bottom-left"] .menu { transform-origin: bottom left; }
.root[data-corner="bottom-right"] .menu { transform-origin: bottom right; }
.root[data-corner="top-left"] .menu { transform-origin: top left; }
.root[data-corner="top-right"] .menu { transform-origin: top right; }

.heading { display: block; padding: 10px 10px 6px; color: rgba(255, 255, 255, 0.45); font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
.row {
  display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; min-height: 34px;
  padding: 0 10px; border: 0; border-radius: 9px; background: transparent; color: rgba(255, 255, 255, 0.85);
  font: inherit; text-align: left; text-decoration: none; cursor: pointer;
}
.row:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.4); outline-offset: -2px; }
@media (hover: hover) and (pointer: fine) { .row:hover { background: rgba(255, 255, 255, 0.08); color: #fff; } }
.row[role="menuitemradio"][aria-checked="true"] { background: rgba(255, 255, 255, 0.12); color: #fff; }
.row.info { cursor: default; color: rgba(255, 255, 255, 0.55); }
@media (hover: hover) and (pointer: fine) { .row.info:hover { background: transparent; color: rgba(255, 255, 255, 0.55); } }
.value { color: rgba(255, 255, 255, 0.85); text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.key { color: rgba(255, 255, 255, 0.35); font-size: 11px; font-variant-numeric: tabular-nums; }
.arrow { color: rgba(255, 255, 255, 0.35); }
.switch { position: relative; width: 28px; height: 16px; border-radius: 999px; background: rgba(255, 255, 255, 0.18); transition: background 150ms ease-out; flex: none; }
.switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 12px; height: 12px; border-radius: 999px; background: #fff; transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1); }
.row[aria-checked="true"] .switch { background: #3b82f6; }
.row[aria-checked="true"] .switch::after { transform: translateX(12px); }
.divider { display: block; height: 1px; margin: 4px 6px; background: rgba(255, 255, 255, 0.1); }
.custom { padding: 6px 10px; color: rgba(255, 255, 255, 0.85); }

@media (prefers-reduced-motion: reduce) {
  .dot, .dot[data-settling], .menu, .switch, .switch::after { transition: none; }
}
`;

function stored(key: string, area: Storage | undefined): string | null {
  try { return area?.getItem(key) ?? null; } catch { return null; }
}
function store(key: string, value: string | null, area: Storage | undefined) {
  try { if (value === null) area?.removeItem(key); else area?.setItem(key, value); } catch { /* storage blocked */ }
}
function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  return !!el && typeof el.tagName === 'string' && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable);
}
function span(className: string, text: string) {
  return Object.assign(document.createElement('span'), { className, textContent: text });
}

/** Puts the circle on the page. Call it only where the circle should show. */
export function mount(initial: Config): Devdot {
  let config = initial;
  const key = 'devdot:' + (config.id ?? 'default');
  const savedCorner = stored(key + ':corner', globalThis.localStorage) as Corner | null;
  let corner: Corner = savedCorner && corners.includes(savedCorner) ? savedCorner : config.corner ?? 'bottom-left';
  let isOpen = false;
  let cleanups: (() => void)[] = [];

  const host = document.createElement('dev-dot');
  const shadow = host.attachShadow({ mode: 'open' });
  shadow.innerHTML = '<style>' + css + '</style>' +
    '<div class="root" data-corner="' + corner + '">' +
    '<div class="menu glass" role="menu" aria-label="Dev tools"></div>' +
    '<button class="dot glass" type="button" aria-haspopup="menu" aria-expanded="false"></button>' +
    '</div>';
  const root = shadow.querySelector('.root') as HTMLDivElement;
  const menu = shadow.querySelector('.menu') as HTMLDivElement;
  const dot = shadow.querySelector('.dot') as HTMLButtonElement;
  root.hidden = stored(key + ':hidden', globalThis.sessionStorage) === '1';
  document.body.appendChild(host);

  const keyedSwitch = () => config.items.find((item): item is Extract<Item, { type: 'switch' }> => item.type === 'switch' && item.keys !== false);

  function paintDot() {
    const sw = keyedSwitch();
    const index = sw ? sw.options.findIndex(option => option.id === sw.value) : -1;
    const active = sw && index >= 0 ? sw.options[index] : null;
    dot.textContent = '';
    if (active) dot.textContent = String(index + 1);
    else dot.appendChild(span('mark', ''));
    const name = config.label ?? 'Dev tools';
    dot.setAttribute('aria-label', active ? name + ': ' + active.label : name);
    dot.title = (active ? active.label + ' · ' : '') + 'Click for ' + name.toLowerCase() + '. Drag to move. Press . to hide.';
  }

  function row<K extends 'button' | 'a' | 'div'>(tag: K, role?: string): HTMLElementTagNameMap[K] {
    const el = document.createElement(tag);
    el.className = 'row';
    if (el instanceof HTMLButtonElement) el.type = 'button';
    if (role) el.setAttribute('role', role);
    menu.appendChild(el);
    return el;
  }

  function paintMenu() {
    const focused = [...menu.querySelectorAll('button, a')].indexOf(shadow.activeElement as Element);
    cleanups.forEach(fn => fn());
    cleanups = [];
    menu.textContent = '';
    const keyed = keyedSwitch();
    for (const item of config.items) {
      switch (item.type) {
        case 'divider':
          menu.appendChild(span('divider', ''));
          break;
        case 'switch':
          if (item.label) menu.appendChild(span('heading', item.label));
          item.options.forEach((option, index) => {
            const el = row('button', 'menuitemradio');
            el.setAttribute('aria-checked', String(option.id === item.value));
            el.append(span('', option.label));
            if (item === keyed && index < 9) el.append(span('key', String(index + 1)));
            el.addEventListener('click', () => item.onChange(option.id));
          });
          break;
        case 'link': {
          const el = row('a', 'menuitem');
          el.href = item.href;
          if (item.newTab) { el.target = '_blank'; el.rel = 'noopener'; }
          el.append(span('', item.label), span('arrow', item.newTab ? '↗' : '→'));
          break;
        }
        case 'button': {
          const el = row('button', 'menuitem');
          el.append(span('', item.label));
          el.addEventListener('click', () => item.onClick());
          break;
        }
        case 'info': {
          const el = row('div');
          el.classList.add('info');
          el.append(span('', item.label), span('value', item.value));
          break;
        }
        case 'toggle': {
          const el = row('button', 'menuitemcheckbox');
          el.setAttribute('aria-checked', String(item.value));
          el.append(span('', item.label), span('switch', ''));
          el.addEventListener('click', () => item.onChange(!item.value));
          break;
        }
        case 'custom': {
          if (item.label) menu.appendChild(span('heading', item.label));
          const el = Object.assign(document.createElement('div'), { className: 'custom' });
          menu.appendChild(el);
          const cleanup = item.render(el);
          if (typeof cleanup === 'function') cleanups.push(cleanup);
          break;
        }
      }
    }
    if (focused >= 0) ([...menu.querySelectorAll('button, a')][focused] as HTMLElement | undefined)?.focus();
  }

  function setOpen(next: boolean, focusMenu = false) {
    isOpen = next;
    menu.toggleAttribute('data-open', next);
    menu.inert = !next;
    dot.setAttribute('aria-expanded', String(next));
    if (next && focusMenu) (menu.querySelector('button, a') as HTMLElement | null)?.focus();
  }

  function setHidden(next: boolean) {
    root.hidden = next;
    if (next) setOpen(false);
    store(key + ':hidden', next ? '1' : null, globalThis.sessionStorage);
  }

  // A click opens the menu; a drag moves the circle, which settles into the nearest corner.
  let press: { x: number; y: number; id: number; dragging: boolean } | null = null;
  let swallowClick = false;
  dot.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    press = { x: event.clientX, y: event.clientY, id: event.pointerId, dragging: false };
    dot.setPointerCapture(event.pointerId);
  });
  dot.addEventListener('pointermove', event => {
    if (!press || event.pointerId !== press.id) return;
    const dx = event.clientX - press.x, dy = event.clientY - press.y;
    if (!press.dragging && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    if (!press.dragging) { press.dragging = true; dot.setAttribute('data-dragging', ''); setOpen(false); }
    dot.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
  });
  const release = (event: PointerEvent) => {
    if (!press || event.pointerId !== press.id) return;
    const was = press;
    press = null;
    dot.removeAttribute('data-dragging');
    if (!was.dragging) return;
    swallowClick = true;
    const before = dot.getBoundingClientRect();
    const next = ((event.clientY < innerHeight / 2 ? 'top' : 'bottom') + '-' + (event.clientX < innerWidth / 2 ? 'left' : 'right')) as Corner;
    corner = next;
    root.dataset.corner = next;
    store(key + ':corner', next, globalThis.localStorage);
    dot.style.transform = '';
    const after = dot.getBoundingClientRect();
    dot.style.transform = 'translate(' + (before.left - after.left) + 'px, ' + (before.top - after.top) + 'px)';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      dot.setAttribute('data-settling', '');
      dot.style.transform = '';
      setTimeout(() => dot.removeAttribute('data-settling'), 320);
    }));
  };
  dot.addEventListener('pointerup', release);
  dot.addEventListener('pointercancel', release);
  dot.addEventListener('click', () => {
    if (swallowClick) { swallowClick = false; return; }
    setOpen(!isOpen);
  });
  dot.addEventListener('keydown', event => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') { event.preventDefault(); event.stopPropagation(); setOpen(true, true); }
  });

  // Up and down move through the open menu.
  menu.addEventListener('keydown', event => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    event.stopPropagation();
    const rows = [...menu.querySelectorAll('button, a')] as HTMLElement[];
    const at = rows.indexOf(shadow.activeElement as HTMLElement);
    rows[(at + (event.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length]?.focus();
  });

  const onKey = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || isTyping(event.composedPath()[0] ?? null)) return;
    if (event.key === '.') { setHidden(!root.hidden); return; }
    if (event.key === 'Escape' && isOpen) { setOpen(false); dot.focus(); return; }
    const sw = keyedSwitch();
    if (!sw || sw.options.length === 0) return;
    const at = sw.options.findIndex(option => option.id === sw.value);
    const num = Number.parseInt(event.key, 10);
    let next = -1;
    if (num >= 1 && num <= Math.min(9, sw.options.length)) next = num - 1;
    else if (event.key === 'ArrowRight') next = (at + 1) % sw.options.length;
    else if (event.key === 'ArrowLeft') next = (at - 1 + sw.options.length) % sw.options.length;
    if (next >= 0 && next !== at) sw.onChange(sw.options[next].id);
  };
  const onOutside = (event: PointerEvent) => { if (isOpen && !event.composedPath().includes(host)) setOpen(false); };
  document.addEventListener('keydown', onKey);
  document.addEventListener('pointerdown', onOutside, true);

  paintDot();
  paintMenu();
  setOpen(false);

  return {
    update(next) { config = next; paintDot(); paintMenu(); },
    open: () => setOpen(true),
    close: () => setOpen(false),
    destroy() {
      cleanups.forEach(fn => fn());
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside, true);
      host.remove();
    },
  };
}
