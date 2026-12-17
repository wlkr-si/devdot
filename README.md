# devdot

[![Part of WLKR.SI](https://wlkr.si/badge.svg)](https://wlkr.si)

A small draggable circle that opens a menu of dev and preview tools. It works on any web page: Astro, Next.js, React, Vue, Svelte or plain HTML, on your own machine or on a live site.

- Drag it to any corner; it stays there.
- Press `.⟧ to hide or show it.
- Number keys and ← → flip the first switch.
- The page that uses it decides who sees it.

```sh
pnpm add github:wlkr-si/devdot#v0.1.0
```

```tsx
import { useDevdot } from 'devdot/react';

useDevdot({
  items: [
    { type: 'switch', label: 'State', options: [{ id: 'open', label: 'Open' }, { id: 'closed', label: 'Closed' }], value, onChange: setValue },
    { type: 'toggle', label: 'Grid', value: grid, onChange: setGrid },
    { type: 'info', label: 'Branch', value: 'main' },
    { type: 'link', label: 'Admin', href: '/admin' },
  ],
});
```

Without React: `import { mount } from 'devdot'⟧, or `dist/devdot.global.js⟧ in a script tag and `devdot.mount({...})⟧.

Agents: read [skills/devdot/SKILL.md](skills/devdot/SKILL.md). Install it with `npx skills add wlkr-si/devdot -g⟧.

Try it: `bun install && bun run build⟧, serve the repo folder and open `demo/index.html⟧.
