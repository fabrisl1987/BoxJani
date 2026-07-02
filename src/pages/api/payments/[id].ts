import type { APIRoute } from 'astro';
import { db } from '../../../db';
import { payments } from '../../../db/schema';
import { eq } from 'drizzle-orm';

export const PUT: APIRoute = async ({ params, request }) => {
  try {
    const id = parseInt(params.id || '');
    if (isNaN(id)) return new Response('Invalid ID', { status: 400 });

    const data = await request.json();
    
    if (!data.status) {
      return new Response('Status is required', { status: 400 });
    }

    const [updatedPayment] = await db.update(payments)
      .set({ status: data.status })
      .where(eq(payments.id, id))
      .returning();

    return new Response(JSON.stringify({ success: true, payment: updatedPayment }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
};
