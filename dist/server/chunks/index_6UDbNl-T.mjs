import { d as db, s as students } from './index_CQZoM_4L.mjs';
import fs from 'fs';
import path from 'path';

const POST = async ({ request }) => {
  try {
    const data = await request.formData();
    const name = data.get("name")?.toString() || "";
    const dni = data.get("dni")?.toString() || "";
    const weight = data.get("weight")?.toString() || "";
    const frequency = data.get("frequency")?.toString() || "3 dias";
    const birthDate = data.get("birthDate")?.toString() || "";
    const phone = data.get("phone")?.toString() || "";
    const email = data.get("email")?.toString() || "";
    const address = data.get("address")?.toString() || "";
    const notes = data.get("notes")?.toString() || "";
    const emergencyContact = data.get("emergencyContact")?.toString() || "";
    const active = data.get("active") !== "false";
    let photoUrl = null;
    const photoFile = data.get("photo");
    if (photoFile && photoFile instanceof File && photoFile.size > 0) {
      const arrayBuffer = await photoFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const fileName = `${Date.now()}_${photoFile.name.replace(/\s+/g, "_")}`;
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, buffer);
      photoUrl = `/uploads/${fileName}`;
    }
    if (!name) {
      return new Response(JSON.stringify({ error: "Name is required" }), { status: 400 });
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
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
