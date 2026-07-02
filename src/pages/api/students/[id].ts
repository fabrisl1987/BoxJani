import type { APIRoute } from 'astro';
import { db } from '../../../db';
import { students } from '../../../db/schema';
import { eq } from 'drizzle-orm';
import fs from 'fs';
import path from 'path';

export const PUT: APIRoute = async ({ params, request }) => {
  try {
    const id = parseInt(params.id || '');
    if (isNaN(id)) return new Response('Invalid ID', { status: 400 });

    const data = await request.formData();
    
    const updateData: any = {};
    if (data.has('name')) updateData.name = data.get('name')?.toString();
    if (data.has('dni')) updateData.dni = data.get('dni')?.toString();
    if (data.has('weight')) updateData.weight = data.get('weight')?.toString();
    if (data.has('frequency')) updateData.frequency = data.get('frequency')?.toString();
    if (data.has('birthDate')) updateData.birthDate = data.get('birthDate')?.toString();
    if (data.has('phone')) updateData.phone = data.get('phone')?.toString();
    if (data.has('email')) updateData.email = data.get('email')?.toString();
    if (data.has('address')) updateData.address = data.get('address')?.toString();
    if (data.has('notes')) updateData.notes = data.get('notes')?.toString();
    if (data.has('emergencyContact')) updateData.emergencyContact = data.get('emergencyContact')?.toString();
    if (data.has('active')) updateData.active = data.get('active') !== 'false';

    // Handle photo upload if present
    const photoFile = data.get('photo');
    if (photoFile && photoFile instanceof File && photoFile.size > 0) {
      const arrayBuffer = await photoFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      
      const fileName = `${Date.now()}_${photoFile.name.replace(/\s+/g, '_')}`;
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, buffer);
      
      updateData.photoUrl = `/uploads/${fileName}`;
    }

    const [updatedStudent] = await db.update(students)
      .set(updateData)
      .where(eq(students.id, id))
      .returning();

    return new Response(JSON.stringify({ success: true, student: updatedStudent }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
};
