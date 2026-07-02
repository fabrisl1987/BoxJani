import type { APIRoute } from 'astro';
import { db } from '../../../db';
import { payments } from '../../../db/schema';

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    
    if (!data.studentId || !data.month || !data.year || !data.status || data.amount === undefined) {
      return new Response('Missing required fields', { status: 400 });
    }

    const [newPayment] = await db.insert(payments).values({
      studentId: data.studentId,
      month: data.month,
      year: data.year,
      status: data.status,
      amount: data.amount,
      paymentDate: new Date().toISOString().split('T')[0] // YYYY-MM-DD
    }).returning();

    return new Response(JSON.stringify({ success: true, payment: newPayment }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
};
