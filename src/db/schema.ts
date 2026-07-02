import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const students = sqliteTable('students', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  dni: text('dni'),
  weight: text('weight'),
  frequency: text('frequency'), // '3 dias' or '5 dias'
  birthDate: text('birth_date'),
  phone: text('phone'),
  email: text('email'),
  address: text('address'),
  notes: text('notes'),
  emergencyContact: text('emergency_contact'),
  active: integer('active', { mode: 'boolean' }).default(true),
  photoUrl: text('photo_url')
});

export const payments = sqliteTable('payments', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  studentId: integer('student_id').notNull().references(() => students.id),
  month: integer('month').notNull(), // 1 to 12
  year: integer('year').notNull(),
  status: text('status').notNull(), // 'PAGO' or 'PENDIENTE'
  amount: real('amount').notNull(),
  paymentDate: text('payment_date') // YYYY-MM-DD
});
