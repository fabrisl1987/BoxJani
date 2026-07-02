import type { APIRoute } from 'astro';
import { db } from '../../../db';
import { students } from '../../../db/schema';
import fs from 'fs';
import path from 'path';

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.formData();
    
    // Extract basic fields
    const name = data.get('name')?.toString() || '';
    const dni = data.get('dni')?.toString() || '';
    const weight = data.get('weight')?.toString() || '';
    const frequency = data.get('frequency')?.toString() || '3 dias';
    const birthDate = data.get('birthDate')?.toString() || '';
    const phone = data.get('phone')?.toString() || '';
    const email = data.get('email')?.toString() || '';
    const address = data.get('address')?.toString() || '';
    const notes = data.get('notes')?.toString() || '';
    const emergencyContact = data.get('emergencyContact')?.toString() || '';
    const active = data.get('active') !== 'false'; // default true
    
    let photoUrl = null;

    // Handle photo upload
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
      
      photoUrl = `/uploads/${fileName}`;
    }

    if (!name) {
      return new Response(JSON.stringify({ error: 'Name is required' }), { status: 400 });
    }

    const [newStudent] = await db.insert(students).values({
      name,
      dni,
      weight,
      frequency,
      birthDate,
      phone,
      email,
      address,
      notes,
      emergencyContact,
      active,
      photoUrl
    }).returning();

    return new Response(JSON.stringify({ success: true, student: newStudent }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
};
