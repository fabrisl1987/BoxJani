import { d as db, p as payments } from './index_CQZoM_4L.mjs';
import { eq } from 'drizzle-orm';

const PUT = async ({ params, request }) => {
  try {
    const id = parseInt(params.id || "");
    if (isNaN(id)) return new Response("Invalid ID", { status: 400 });
    const data = await request.json();
    if (!data.status) {
      return new Response("Status is required", { status: 400 });
    }
    const [updatedPayment] = await db.update(payments).set({ status: data.status }).where(eq(payments.id, id)).returning();
    return new Response(JSON.stringify({ success: true, payment: updatedPayment }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  PUT
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
