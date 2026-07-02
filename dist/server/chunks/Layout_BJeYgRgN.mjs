import { c as createComponent } from './astro-component_DrG7CVSk.mjs';
import 'piccolore';
import { p as renderHead, g as addAttribute, q as renderSlot, h as renderTemplate } from './server_BLgk-Kj2.mjs';
import 'clsx';

const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Layout;
  const { title } = Astro2.props;
  const currentPath = Astro2.url.pathname;
  return renderTemplate`<html lang="es"> <head><meta charset="UTF-8"><meta name="description" content="Janibox - Gestión de Gimnasio"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><title>${title} | Janibox</title>${renderHead()}</head> <body> <div class="layout-container"> <aside class="sidebar"> <div class="sidebar-logo"> <!-- Icon for the gym --> <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-swords"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline><line x1="13" x2="19" y1="19" y2="13"></line><line x1="16" x2="20" y1="16" y2="20"></line><line x1="19" x2="21" y1="21" y2="19"></line><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"></polyline><line x1="5" x2="9" y1="14" y2="18"></line><line x1="7" x2="4" y1="17" y2="20"></line><line x1="3" x2="5" y1="19" y2="21"></line></svg>
Janibox
</div> <nav class="nav-menu"> <a href="/"${addAttribute(`nav-item ${currentPath === "/" ? "active" : ""}`, "class")}>
Dashboard
</a> <a href="/alumnos"${addAttribute(`nav-item ${currentPath.startsWith("/alumnos") ? "active" : ""}`, "class")}>
Alumnos
</a> <a href="/planilla"${addAttribute(`nav-item ${currentPath.startsWith("/planilla") ? "active" : ""}`, "class")}>
Planilla Mensual
</a> </nav> </aside> <main class="main-content"> ${renderSlot($$result, $$slots["default"])} </main> </div> </body></html>`;
}, "C:/Users/FabriSL/Desktop/boxeo_page/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };
