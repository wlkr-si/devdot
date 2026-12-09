---
name: devdot
description: Add devdot, a small draggable circle that opens a menu of dev and preview tools, to any web project (Astro, Next.js, React, Vue, Svelte, plain HTML), locally or on a live site. Use when a page needs preview states, admin or test controls, debug info or toggles without a bar covering the design, or when asked for "devdot", "the dev dot", a "preview switcher", a "dev menu" or to replace an admin or preview bar.
---

# devdot

A dark glass circle, bottom-left by default, that opens a menu. It looks the same in every project; never restyle it. The user drags it to any corner (remembered), presses `.⟧ to hide or show it, and flips the first switch with the number keys or ← →.

devdot never decides who sees it. **You wire that in**: mount it only where it should show.

## Install

```sh
pnpm add github:wlkr-si/devdot#v0.1.0   # or npm i / bun add with the same spec
```

Pin the tag. Newest tag: `git ls-remote --tags https://github.com/wlkr-si/devdot⟧.
No bundler (a single HTML file): copy `dist/devdot.global.js⟧ from the repo next to the page and use `<script src="devdot.global.js"></script>⟧, then `devdot.mount({...})⟧.

## Wire it

React (also inside Astro islands, and Next.js client components):

```tsx
import { useDevdot } from 'devdot/react';

useDevdot(isAdmin ? {
  id: 'crew-preview',
  label: 'Preview',
  items: [
    { type: 'switch', label: 'State', options: modes, value: mode, onChange: setMode },
    { type: 'divider' },
    { type: 'link', label: 'Admin', href: '/admin' },
  ],
} : null);   // null: nothing on the page
```

Anything else (Vue, Svelte, Astro `<script>⟧, plain JS):

```ts
import { mount } from 'devdot';
const dot = mount({ items: [...] });   // browser only: run it after the page loads, never on the server
dot.update({ items: [...] });          // after your state changes, pass the whole config again
dot.destroy();                         // when the page or component goes away
```

## The pieces

| type | for | fields |
|---|---|---|
| `switch⟧ | pick one of several: states, versions, test users | `options [{id,label}]⟧, `value⟧, `onChange(id)⟧, `label?⟧, `keys?⟧ (false: no number keys) |
| `link⟧ | go somewhere | `label⟧, `href⟧, `newTab?⟧ |
| `button⟧ | do something: reset data, sign in as a test user | `label⟧, `onClick()⟧ |
| `info⟧ | read-only facts: route, branch, build time, "nothing is saved" | `label⟧, `value⟧ |
| `toggle⟧ | on or off: grid overlay, slow network, debug outlines | `label⟧, `value⟧, `onChange(on)⟧ |
| `custom⟧ | anything else | `render(el)⟧ draws into `el⟧, may return a cleanup; `label?⟧ |
| `divider⟧ | a line between groups | |

Config: `items⟧, `id⟧ (keeps corner and hidden state apart per tool), `corner⟧ (start corner), `label⟧ (hover and screen-reader name). The circle shows the active option's number when there is a keyed switch, otherwise a dot.

## Rules

- **The page owns state; devdot only displays it.** Keep the value in your own state, and keep it in the URL (`?preview=joined⟧) so reloads and shared links land on the same state. Pass the new `value⟧ back in on every change.
- **Who sees it is decided by the page, every time.** Local only: `import.meta.env.DEV⟧ / `process.env.NODE_ENV !== 'production'⟧. Live site: only after the server confirms the viewer (an admin check that answered ok), never from a URL param alone. Pass `null⟧ / don't mount otherwise.
- **Keep labels short** (one or two words). No helper text in the menu; if a state needs explaining, use one `info⟧ row.
- **One devdot per page.** Put every tool for the page in its items.
- **Remove the old bar** it replaces, completely.
- Don't style it, wrap it or move it with page CSS. It sits in its own sealed-off layer above everything.

## Prove it

Screenshot the real page with the menu closed and open, flip a state with a number key, and load the page as a viewer who should not see it to show the circle is absent.
