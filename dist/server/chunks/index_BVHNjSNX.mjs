import { c as createComponent } from './astro-component_DrG7CVSk.mjs';
import 'piccolore';
import { o as renderComponent, h as renderTemplate, m as maybeRenderHead, g as addAttribute } from './server_BLgk-Kj2.mjs';
import { $ as $$Layout } from './Layout_BJeYgRgN.mjs';
import { d as db, s as students, p as payments } from './index_CQZoM_4L.mjs';
import { and, eq } from 'drizzle-orm';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const today = /* @__PURE__ */ new Date();
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();
  const allStudents = await db.select().from(students);
  const activeStudents = allStudents.filter((s) => s.active);
  const inactiveStudentsCount = allStudents.length - activeStudents.length;
  const currentMonthPayments = await db.select().from(payments).where(and(eq(payments.month, currentMonth), eq(payments.year, currentYear)));
  const studentsWithPayments = new Set(currentMonthPayments.map((p) => p.studentId));
  for (const student of activeStudents) {
    if (!studentsWithPayments.has(student.id)) {
      const baseAmount = student.frequency === "5 dias" ? 3e4 : 25e3;
      await db.insert(payments).values({
        studentId: student.id,
        month: currentMonth,
        year: currentYear,
        status: "PENDIENTE",
        amount: baseAmount
      });
    }
  }
  const updatedCurrentMonthPayments = await db.select().from(payments).where(and(eq(payments.month, currentMonth), eq(payments.year, currentYear)));
  const totalPaid = updatedCurrentMonthPayments.filter((p) => p.status === "PAGO").reduce((sum, p) => sum + p.amount, 0);
  const totalPending = updatedCurrentMonthPayments.filter((p) => p.status === "PENDIENTE").reduce((sum, p) => sum + p.amount, 0);
  const totalStudentsExpectedToPay = updatedCurrentMonthPayments.length;
  const paidCount = updatedCurrentMonthPayments.filter((p) => p.status === "PAGO").length;
  const paidPercentage = totalStudentsExpectedToPay === 0 ? 0 : Math.round(paidCount / totalStudentsExpectedToPay * 100);
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Dashboard" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="page-header"> <h1 class="page-title">Dashboard General</h1> </div>  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;"> <div class="card"> <h3 style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Alumnos Activos</h3> <p style="font-size: 2rem; font-weight: 700; color: var(--primary);">${activeStudents.length}</p> </div> <div class="card"> <h3 style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Alumnos de Baja</h3> <p style="font-size: 2rem; font-weight: 700; color: var(--danger);">${inactiveStudentsCount}</p> </div> <div class="card"> <h3 style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Pagos (Mes Actual)</h3> <p style="font-size: 2rem; font-weight: 700; color: var(--success);">${paidPercentage}%</p> <div style="width: 100%; height: 8px; background: #e2e8f0; border-radius: 4px; margin-top: 1rem; overflow: hidden;"> <div${addAttribute(`width: ${paidPercentage}%; height: 100%; background: var(--success);`, "style")}></div> </div> </div> </div>  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 1.5rem;"> <div class="card"> <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1.5rem;">Finanzas del Mes</h2> <div style="display: flex; justify-content: space-between; padding: 1rem 0; border-bottom: 1px solid #e2e8f0;"> <span style="color: var(--text-muted);">Ingresos del mes (Abonado)</span> <span style="font-weight: 600; color: var(--success); font-size: 1.125rem;">$${totalPaid.toLocaleString()}</span> </div> <div style="display: flex; justify-content: space-between; padding: 1rem 0;"> <span style="color: var(--text-muted);">Pendiente de cobro</span> <span style="font-weight: 600; color: var(--warning); font-size: 1.125rem;">$${totalPending.toLocaleString()}</span> </div> </div> <div class="card"> <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1.5rem;">Aumentos de Cuota</h2> <div style="padding: 1rem; background: var(--primary-light); border-radius: var(--radius-md); margin-bottom: 1rem;"> <div style="font-weight: 600; color: var(--primary); margin-bottom: 0.5rem;">Frecuencia: 3 días por semana</div> <div style="font-size: 1.5rem; font-weight: 700; color: var(--text-main);">$25,000</div> <div style="font-size: 0.875rem; color: var(--text-muted); margin-top: 0.25rem;">Actualizado desde Mayo 2026 (Anterior: $20,000)</div> </div> <div style="padding: 1rem; background: var(--surface); border: 1px solid #e2e8f0; border-radius: var(--radius-md);"> <div style="font-weight: 600; color: var(--text-main); margin-bottom: 0.5rem;">Frecuencia: 5 días por semana</div> <div style="font-size: 1.5rem; font-weight: 700; color: var(--text-main);">$30,000</div> <div style="font-size: 0.875rem; color: var(--text-muted); margin-top: 0.25rem;">Actualizado desde Mayo 2026 (Anterior: $25,000)</div> </div> </div> </div> ` })}`;
}, "C:/Users/FabriSL/Desktop/boxeo_page/src/pages/index.astro", void 0);

const $$file = "C:/Users/FabriSL/Desktop/boxeo_page/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
