import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';

export default function PlanillaMensual({ initialStudents, initialPayments }) {
  const [students] = useState(initialStudents);
  const [payments, setPayments] = useState(initialPayments);
  const [searchTerm, setSearchTerm] = useState('');
  const [cuotaAmount, setCuotaAmount] = useState(15000); // Valor por defecto
  const [currentYear] = useState(new Date().getFullYear());

  const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

  // Filtrar estudiantes por término de búsqueda
  const filteredStudents = useMemo(() => {
    return students.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [students, searchTerm]);

  // Agrupar pagos de manera rápida por estudiante y mes
  const paymentsByStudent = useMemo(() => {
    const map = {};
    for (const p of payments) {
      if (p.year === currentYear) {
        if (!map[p.studentId]) map[p.studentId] = {};
        map[p.studentId][p.month] = p;
      }
    }
    return map;
  }, [payments, currentYear]);

  const handleRegisterPayment = async (studentId, month) => {
    const existingPayment = paymentsByStudent[studentId]?.[month];
    
    // Si ya está pagado, no hacemos nada (o podríamos permitir cancelarlo si se desea, pero por ahora no)
    if (existingPayment?.status === 'PAGO') {
      if (window.confirm('Este mes ya está pagado. ¿Deseas pasarlo a PENDIENTE?')) {
        try {
          const res = await fetch(`/api/payments/${existingPayment.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: 'PENDIENTE' })
          });
          if (res.ok) {
            setPayments(prev => prev.map(p => p.id === existingPayment.id ? { ...p, status: 'PENDIENTE' } : p));
          }
        } catch (e) {
          console.error(e);
          alert('Error actualizando el pago');
        }
      }
      return;
    }

    // Si está pendiente, pasarlo a pagado
    if (existingPayment?.status === 'PENDIENTE') {
      try {
        const res = await fetch(`/api/payments/${existingPayment.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'PAGO' })
        });
        if (res.ok) {
          setPayments(prev => prev.map(p => p.id === existingPayment.id ? { ...p, status: 'PAGO' } : p));
        }
      } catch (e) {
        console.error(e);
        alert('Error actualizando el pago');
      }
      return;
    }

    // Si no existe, lo creamos
    try {
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId,
          month,
          year: currentYear,
          status: 'PAGO',
          amount: cuotaAmount
        })
      });
      if (res.ok) {
        const { payment } = await res.json();
        setPayments(prev => [...prev, payment]);
      } else {
        alert('Error al registrar el pago');
      }
    } catch (e) {
      console.error(e);
      alert('Error de conexión al registrar el pago');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        {/* Buscador */}
        <div style={{ position: 'relative', width: '300px' }}>
          <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
          <input 
            type="text" 
            className="input-field" 
            placeholder="Buscar alumno..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        {/* Valor de Cuota */}
      {/* <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--surface)', padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
        <label style={{ fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>Valor de Cuota del Mes ($):</label>
        <input 
          type="number" 
          className="input-field" 
          style={{ width: '120px', padding: '0.5rem' }}
          value={cuotaAmount}
          onChange={(e) => setCuotaAmount(Number(e.target.value))}
          min="0"
        />
      </div> */}
    </div>

    <div className="card" style={{ padding: 0, overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
        <thead>
          <tr style={{ background: 'var(--surface)', borderBottom: '2px solid var(--border-color)' }}>
            <th style={{ padding: '1rem', color: 'var(--text-main)', fontWeight: 600, minWidth: '200px', position: 'sticky', left: 0, background: 'var(--surface)', zIndex: 10, borderRight: '1px solid var(--border-color)' }}>
              Alumno
            </th>
            <th style={{ padding: '1rem', color: 'var(--text-main)', fontWeight: 600, textAlign: 'center' }}>Estado</th>
            {months.map(m => (
              <th key={m} style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontWeight: 500, textAlign: 'center', minWidth: '80px' }}>
                {monthNames[m - 1]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map(student => (
            <tr key={student.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.backgroundColor='var(--surface-hover)'} onMouseOut={e => e.currentTarget.style.backgroundColor='transparent'}>
              <td style={{ padding: '1rem', fontWeight: 500, color: 'var(--text-main)', position: 'sticky', left: 0, background: 'inherit', borderRight: '1px solid var(--border-color)', zIndex: 1 }}>
                  {student.name}
                </td>
                <td style={{ padding: '1rem', textAlign: 'center' }}>
                  <span className={`badge ${student.active ? 'success' : 'danger'}`} style={{ fontSize: '0.75rem' }}>
                    {student.active ? 'Activo' : 'Baja'}
                  </span>
                </td>
                {months.map(m => {
                  const payment = paymentsByStudent[student.id]?.[m];
                  const status = payment?.status;
                  
                  return (
                    <td key={m} style={{ padding: '0.5rem', textAlign: 'center', cursor: 'pointer' }} onClick={() => handleRegisterPayment(student.id, m)}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                        {status === 'PAGO' && (
                          <div title={`Pagado: $${payment.amount}`} style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--success)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', margin: '0 auto', boxShadow: '0 2px 4px rgba(16, 185, 129, 0.2)', transition: 'transform 0.1s' }} onMouseOver={e => e.currentTarget.style.transform='scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform='scale(1)'}>
                            ✓
                          </div>
                        )}
                        {status === 'PENDIENTE' && (
                          <div title={`Pendiente: $${payment.amount}`} style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--warning)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', margin: '0 auto', boxShadow: '0 2px 4px rgba(245, 158, 11, 0.2)', transition: 'transform 0.1s' }} onMouseOver={e => e.currentTarget.style.transform='scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform='scale(1)'}>
                            !
                          </div>
                        )}
                        {!status && (
                          <div title="Click para registrar pago" style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'transparent', border: '1px dashed #cbd5e1', color: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', margin: '0 auto', transition: 'all 0.2s' }} onMouseOver={e => { e.currentTarget.style.background = '#e2e8f0'; e.currentTarget.style.color = '#64748b'; e.currentTarget.innerText = '+'; }} onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'transparent'; e.currentTarget.innerText = ''; }}>
                          </div>
                        )}
                      </div>
                    </td>
                  )
                })}
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan={months.length + 2} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No se encontraron alumnos con ese nombre.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>✓</div>
          Pago realizado (Click para pasar a pendiente)
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--warning)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>!</div>
          Pago pendiente (Click para registrar)
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1px dashed #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}></div>
          Sin registrar (Click para registrar nuevo pago)
        </div>
      </div>
    </div>
  );
}
