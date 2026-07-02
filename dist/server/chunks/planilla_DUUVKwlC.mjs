import { c as createComponent } from './astro-component_DrG7CVSk.mjs';
import 'piccolore';
import { o as renderComponent, h as renderTemplate, m as maybeRenderHead } from './server_BLgk-Kj2.mjs';
import { $ as $$Layout } from './Layout_BJeYgRgN.mjs';
import { d as db, s as students, p as payments } from './index_CQZoM_4L.mjs';

const $$Planilla = createComponent(async ($$result, $$props, $$slots) => {
  const allStudents = await db.select().from(students);
  const allPayments = await db.select().from(payments);
  const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const paymentsByStudent = {};
  for (const p of allPayments) {
    if (!paymentsByStudent[p.studentId]) paymentsByStudent[p.studentId] = {};
    paymentsByStudent[p.studentId][p.month] = p.status;
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Planilla Mensual" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="page-header"> <h1 class="page-title">Planilla Mensual de Pagos</h1> </div> <div class="card" style="padding: 0; overflow-x: auto;"> <table style="width: 100%; border-collapse: collapse; text-align: left; min-width: 800px;"> <thead> <tr style="background: var(--surface); border-bottom: 2px solid #e2e8f0;"> <th style="padding: 1rem; color: var(--text-main); font-weight: 600; min-width: 200px; position: sticky; left: 0; background: var(--surface); z-index: 10; border-right: 1px solid #e2e8f0;">
Alumno
</th> <th style="padding: 1rem; color: var(--text-main); font-weight: 600; text-align: center;">Estado</th> ${months.map((m) => renderTemplate`<th style="padding: 1rem 0.5rem; color: var(--text-muted); font-weight: 500; text-align: center; min-width: 80px;"> ${monthNames[m - 1]} </th>`)} </tr> </thead> <tbody> ${allStudents.map((student) => renderTemplate`<tr style="border-bottom: 1px solid #e2e8f0; transition: background 0.2s;" onmouseover="this.style.backgroundColor='#f1f5f9'" onmouseout="this.style.backgroundColor='transparent'"> <td style="padding: 1rem; font-weight: 500; color: var(--text-main); position: sticky; left: 0; background: inherit; border-right: 1px solid #e2e8f0; z-index: 1;"> ${student.name} </td> <td style="padding: 1rem; text-align: center;"> ${student.active ? renderTemplate`<span class="badge success" style="font-size: 0.75rem;">Activo</span>` : renderTemplate`<span class="badge danger" style="font-size: 0.75rem;">Baja</span>`} </td> ${months.map((m) => {
    const status = paymentsByStudent[student.id]?.[m];
    return renderTemplate`<td style="padding: 1rem 0.5rem; text-align: center;"> ${status === "PAGO" && renderTemplate`<div title="Pagado" style="width: 24px; height: 24px; border-radius: 50%; background: var(--success); color: white; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; margin: 0 auto;">✓</div>`} ${status === "PENDIENTE" && renderTemplate`<div title="Pendiente" style="width: 24px; height: 24px; border-radius: 50%; background: var(--warning); color: white; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; margin: 0 auto;">!</div>`} ${!status && renderTemplate`<div style="color: var(--text-muted); font-size: 12px;">-</div>`} </td>`;
  })} </tr>`)} </tbody> </table> </div> <div style="margin-top: 2rem; display: flex; gap: 1.5rem;"> <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-muted); font-size: 0.875rem;"> <div style="width: 20px; height: 20px; border-radius: 50%; background: var(--success); display: flex; align-items: center; justify-content: center; color: white;">✓</div>
Pago realizado
</div> <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-muted); font-size: 0.875rem;"> <div style="width: 20px; height: 20px; border-radius: 50%; background: var(--warning); display: flex; align-items: center; justify-content: center; color: white;">!</div>
Pago pendiente
</div> </div> ` })}`;
}, "C:/Users/FabriSL/Desktop/boxeo_page/src/pages/planilla.astro", void 0);

const $$file = "C:/Users/FabriSL/Desktop/boxeo_page/src/pages/planilla.astro";
const $$url = "/planilla";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Planilla,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
