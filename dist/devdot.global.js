(()=>{var O=["bottom-left","bottom-right","top-left","top-right"];function E(d){try{return globalThis[d]}catch{return}}function I(d,i){try{return i?.getItem(d)??null}catch{return null}}function H(d,i,u){try{if(i===null)u?.removeItem(d);else u?.setItem(d,i)}catch{}}function P(d){let i=d;return!!i&&typeof i.tagName==="string"&&(/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)||i.isContentEditable)}function l(d,i){return Object.assign(document.createElement("span"),{className:d,textContent:i})}function M(d){let i=d,u="devdot:"+(i.id??"default"),w=I(u+":corner",E("localStorage")),C=w&&O.includes(w)?w:i.corner??"bottom-left",m=!1,h=[],x=document.createElement("dev-dot"),g=x.attachShadow({mode:"open"});g.innerHTML=`<style>
:host { all: initial; }
* { box-sizing: border-box; }
.root {
  position: fixed; z-index: 2147483647; width: 40px; height: 40px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: 13px; line-height: 1;
  color: #fff; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.root[data-corner="bottom-left"] { left: 16px; bottom: 16px; }
.root[data-corner="bottom-right"] { right: 16px; bottom: 16px; }
.root[data-corner="top-left"] { left: 16px; top: 16px; }
.root[data-corner="top-right"] { right: 16px; top: 16px; }
.root[hidden] { display: none; }

.glass {
  background: rgba(10, 10, 10, 0.82);
  -webkit-backdrop-filter: blur(12px) saturate(1.4); backdrop-filter: blur(12px) saturate(1.4);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08) inset, 0 8px 24px rgba(0, 0, 0, 0.24), 0 2px 6px rgba(0, 0, 0, 0.12);
}

.dot {
  position: absolute; inset: 0; display: grid; place-items: center; width: 40px; height: 40px;
  padding: 0; border: 0; border-radius: 999px; color: #fff; font: inherit; font-weight: 600; cursor: pointer;
  touch-action: none; transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dot:active { transform: scale(0.94); }
.dot:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.4); outline-offset: 2px; }
.dot[data-dragging] { cursor: grabbing; transition: none; }
.dot[data-settling] { transition: transform 300ms cubic-bezier(0.23, 1, 0.32, 1); }
.mark { width: 8px; height: 8px; border-radius: 999px; background: #fff; }

.menu {
  position: absolute; width: 248px; max-height: min(480px, calc(100vh - 80px)); overflow: auto;
  padding: 4px; border-radius: 14px; opacity: 0; transform: scale(0.96); pointer-events: none;
  transition: opacity 150ms ease-out, transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
}
.menu[data-open] { opacity: 1; transform: scale(1); pointer-events: auto; }
.root[data-corner^="bottom"] .menu { bottom: 48px; }
.root[data-corner^="top"] .menu { top: 48px; }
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
</style><div class="root" data-corner="`+C+'"><div class="menu glass" role="menu" aria-label="Dev tools"></div><button class="dot glass" type="button" aria-haspopup="menu" aria-expanded="false"></button></div>';let y=g.querySelector(".root"),s=g.querySelector(".menu"),r=g.querySelector(".dot");y.hidden=I(u+":hidden",E("sessionStorage"))==="1",document.body.appendChild(x);let v=()=>i.items.find((t)=>t.type==="switch"&&t.keys!==!1);function S(){let t=v(),n=t?t.options.findIndex((a)=>a.id===t.value):-1,e=t&&n>=0?t.options[n]:null;if(r.textContent="",e)r.textContent=String(n+1);else r.appendChild(l("mark",""));let o=i.label??"Dev tools";r.setAttribute("aria-label",e?o+": "+e.label:o),r.title=(e?e.label+" · ":"")+"Click for "+o.toLowerCase()+". Drag to move. Press . to hide."}function b(t,n){let e=document.createElement(t);if(e.className="row",e instanceof HTMLButtonElement)e.type="button";if(n)e.setAttribute("role",n);return s.appendChild(e),e}function L(){let t=[...s.querySelectorAll("button, a")].indexOf(g.activeElement);h.forEach((e)=>e()),h=[],s.textContent="";let n=v();for(let e of i.items)switch(e.type){case"divider":s.appendChild(l("divider",""));break;case"switch":if(e.label)s.appendChild(l("heading",e.label));e.options.forEach((o,a)=>{let f=b("button","menuitemradio");if(f.setAttribute("aria-checked",String(o.id===e.value)),f.append(l("",o.label)),e===n&&a<9)f.append(l("key",String(a+1)));f.addEventListener("click",()=>e.onChange(o.id))});break;case"link":{let o=b("a","menuitem");if(o.href=e.href,e.newTab)o.target="_blank",o.rel="noopener";o.append(l("",e.label),l("arrow",e.newTab?"↗":"→"));break}case"button":{let o=b("button","menuitem");o.append(l("",e.label)),o.addEventListener("click",()=>e.onClick());break}case"info":{let o=b("div");o.classList.add("info"),o.append(l("",e.label),l("value",e.value));break}case"toggle":{let o=b("button","menuitemcheckbox");o.setAttribute("aria-checked",String(e.value)),o.append(l("",e.label),l("switch","")),o.addEventListener("click",()=>e.onChange(!e.value));break}case"custom":{if(e.label)s.appendChild(l("heading",e.label));let o=Object.assign(document.createElement("div"),{className:"custom"});s.appendChild(o);let a=e.render(o);if(typeof a==="function")h.push(a);break}}if(t>=0)[...s.querySelectorAll("button, a")][t]?.focus()}function p(t,n=!1){if(m=t,s.toggleAttribute("data-open",t),s.inert=!t,r.setAttribute("aria-expanded",String(t)),t&&n)s.querySelector("button, a")?.focus()}function G(t){if(y.hidden=t,t)p(!1);H(u+":hidden",t?"1":null,E("sessionStorage"))}let c=null,k=!1;r.addEventListener("pointerdown",(t)=>{if(t.button!==0)return;c={x:t.clientX,y:t.clientY,id:t.pointerId,dragging:!1},r.setPointerCapture(t.pointerId)}),r.addEventListener("pointermove",(t)=>{if(!c||t.pointerId!==c.id)return;let n=t.clientX-c.x,e=t.clientY-c.y;if(!c.dragging&&Math.hypot(n,e)<4)return;if(!c.dragging)c.dragging=!0,r.setAttribute("data-dragging",""),p(!1);r.style.transform="translate("+n+"px, "+e+"px)"});let D=(t)=>{if(!c||t.pointerId!==c.id)return;let n=c;if(c=null,r.removeAttribute("data-dragging"),!n.dragging)return;k=!0;let e=r.getBoundingClientRect(),o=(t.clientY<innerHeight/2?"top":"bottom")+"-"+(t.clientX<innerWidth/2?"left":"right");C=o,y.dataset.corner=o,H(u+":corner",o,E("localStorage")),r.style.transform="";let a=r.getBoundingClientRect();r.style.transform="translate("+(e.left-a.left)+"px, "+(e.top-a.top)+"px)",requestAnimationFrame(()=>requestAnimationFrame(()=>{r.setAttribute("data-settling",""),r.style.transform="",setTimeout(()=>r.removeAttribute("data-settling"),320)}))};r.addEventListener("pointerup",D),r.addEventListener("pointercancel",D),r.addEventListener("click",()=>{if(k){k=!1;return}p(!m)}),r.addEventListener("keydown",(t)=>{if(t.key==="ArrowUp"||t.key==="ArrowDown")t.preventDefault(),t.stopPropagation(),p(!0,!0)}),s.addEventListener("keydown",(t)=>{if(t.key!=="ArrowUp"&&t.key!=="ArrowDown")return;t.preventDefault(),t.stopPropagation();let n=[...s.querySelectorAll("button, a")],e=n.indexOf(g.activeElement);n[(e+(t.key==="ArrowDown"?1:-1)+n.length)%n.length]?.focus()});let T=(t)=>{if(t.defaultPrevented||t.metaKey||t.ctrlKey||t.altKey||P(t.composedPath()[0]??null))return;if(t.key==="."){G(!y.hidden);return}if(t.key==="Escape"&&m){p(!1),r.focus();return}let n=v();if(!n||n.options.length===0)return;let e=n.options.findIndex((f)=>f.id===n.value),o=Number.parseInt(t.key,10),a=-1;if(o>=1&&o<=Math.min(9,n.options.length))a=o-1;else if(t.key==="ArrowRight")a=(e+1)%n.options.length;else if(t.key==="ArrowLeft")a=(e-1+n.options.length)%n.options.length;if(a>=0&&a!==e)n.onChange(n.options[a].id)},A=(t)=>{if(m&&!t.composedPath().includes(x))p(!1)};return document.addEventListener("keydown",T),document.addEventListener("pointerdown",A,!0),S(),L(),p(!1),{update(t){i=t,S(),L()},open:()=>p(!0),close:()=>p(!1),destroy(){h.forEach((t)=>t()),document.removeEventListener("keydown",T),document.removeEventListener("pointerdown",A,!0),x.remove()}}}globalThis.devdot={mount:M};})();
