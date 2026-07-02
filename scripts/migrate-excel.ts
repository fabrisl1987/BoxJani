import xlsx from 'xlsx';
import path from 'path';
import { db } from '../src/db';
import { students, payments } from '../src/db/schema';
import fs from 'fs';

async function main() {
  const filePath = path.resolve(process.cwd(), 'janibox.xlsx');
  
  if (!fs.existsSync(filePath)) {
    console.error('File janibox.xlsx not found!');
    return;
  }

  console.log('Reading Excel file...');
  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  
  // Convert sheet to JSON
  const data = xlsx.utils.sheet_to_json(worksheet);
  
  const monthMap: Record<string, number> = {
    'ENERO 2026': 1, 'FEBRERO 2026': 2, 'MARZO 2026': 3, 'ABRIL 2026': 4,
    'MAYO 2026': 5, 'JUNIO 2026': 6, 'JULIO 2026': 7, 'AGOSTO 2026': 8,
    'SEPTIEMBRE 2026': 9, 'OCTUBRE 2026': 10, 'NOVIEMBRE 2026': 11, 'DICIEMBRE 2026': 12
  };

  console.log(`Found ${data.length} records. Migrating...`);

  for (const row of data as any[]) {
    const name = row['Apellido y Nombre'];
    if (!name) continue;

    // Insert student
    const [student] = await db.insert(students).values({
      name: name.toString().trim(),
      frequency: '3 dias', // default
      active: true,
    }).returning({ id: students.id });

    // Process payments
    for (const [col, value] of Object.entries(row)) {
      const monthNum = monthMap[col.toUpperCase()];
      if (monthNum && value) {
        const valStr = value.toString().toUpperCase().trim();
        const status = valStr === 'PAGO' ? 'PAGO' : 'PENDIENTE';
        
        // Base pricing logic (for 3 days)
        let amount = 25000;
        if (monthNum <= 4) amount = 20000; // March and April

        await db.insert(payments).values({
          studentId: student.id,
          month: monthNum,
          year: 2026,
          status: status,
          amount: amount
        });
      }
    }
  }

  console.log('Migration completed successfully!');
}

main().catch(console.error);
