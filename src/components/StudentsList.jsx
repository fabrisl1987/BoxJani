import React, { useState, useMemo } from 'react';
import { Search, FileText, X, User, Plus, Edit2, Check, UserPlus } from 'lucide-react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

export default function StudentsList({ initialStudents }) {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isAddingStudent, setIsAddingStudent] = useState(false);
  const [isEditingStudent, setIsEditingStudent] = useState(false);

  // Filtro instantáneo
  const filteredStudents = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return students.filter(s => {
      const matchName = s.name.toLowerCase().includes(term);
      const matchDni = s.dni && String(s.dni).includes(term);
      return matchName || matchDni;
    });
  }, [students, searchTerm]);

  const getMonthName = (monthNum) => {
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return months[monthNum - 1] || monthNum;
  };

  const generateGeneralPDF = () => {
    const doc = new jsPDF();
    doc.text("Listado General de Alumnos - Janibox", 14, 15);
    
    const tableData = filteredStudents.map(s => [
      s.id,
      s.name,
      s.active ? 'Activo' : 'Baja',
      s.frequency || 'N/A'
    ]);

    doc.autoTable({
      startY: 25,
      head: [['ID', 'Nombre', 'Estado', 'Frecuencia']],
      body: tableData,
    });

    doc.save("listado_alumnos.pdf");
  };

  const generateStudentPDF = (student) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(`Ficha del Alumno: ${student.name}`, 14, 20);
    
    doc.setFontSize(12);
    doc.text(`Estado: ${student.active ? 'Activo' : 'De Baja'}`, 14, 30);
    doc.text(`DNI: ${student.dni || 'No registrado'}`, 14, 38);
    doc.text(`Peso: ${student.weight || 'No registrado'}`, 14, 46);
    doc.text(`Frecuencia: ${student.frequency || 'No registrado'}`, 14, 54);
    doc.text(`Teléfono: ${student.phone || 'No registrado'}`, 14, 62);
    doc.text(`Email: ${student.email || 'No registrado'}`, 14, 70);
    
    doc.text("Historial de Pagos:", 14, 85);
    
    const paymentsData = student.payments.map(p => [
      `${getMonthName(p.month)} ${p.year}`,
      `$${p.amount}`,
      p.status
    ]);

    doc.autoTable({
      startY: 90,
      head: [['Período', 'Monto', 'Estado']],
      body: paymentsData,
    });

    doc.save(`ficha_${student.name.replace(/\s+/g, '_')}.pdf`);
  };

  const handleRegisterPayment = async (paymentId) => {
    try {
      const res = await fetch(`/api/payments/${paymentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'PAGO' })
      });
      if (res.ok) {
        // Update local state
        const updatedStudents = students.map(s => {
          if (s.id === selectedStudent.id) {
            return {
              ...s,
              payments: s.payments.map(p => p.id === paymentId ? { ...p, status: 'PAGO' } : p)
            };
          }
          return s;
        });
        setStudents(updatedStudents);
        setSelectedStudent(updatedStudents.find(s => s.id === selectedStudent.id));
      }
    } catch (e) {
      console.error(e);
      alert('Error registrando el pago');
    }
  };

  const StudentForm = ({ initialData, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
      name: initialData?.name || '',
      dni: initialData?.dni || '',
      weight: initialData?.weight || '',
      frequency: initialData?.frequency || '3 dias',
      birthDate: initialData?.birthDate || '',
      phone: initialData?.phone || '',
      email: initialData?.email || '',
      address: initialData?.address || '',
      notes: initialData?.notes || '',
      emergencyContact: initialData?.emergencyContact || '',
      active: initialData ? initialData.active : true,
    });
    const [photo, setPhoto] = useState(null);

    const handleSubmit = async (e) => {
      e.preventDefault();
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        form.append(key, value);
      });
      if (photo) form.append('photo', photo);
      await onSubmit(form);
    };

    return (
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div style={{ gridColumn: 'span 2' }}>
          <label>Nombre Completo</label>
          <input required className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div>
          <label>DNI</label>
          <input className="input-field" value={formData.dni} onChange={e => setFormData({...formData, dni: e.target.value})} />
        </div>
        <div>
          <label>Peso</label>
          <input className="input-field" value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} />
        </div>
        <div>
          <label>Frecuencia</label>
          <select className="input-field" value={formData.frequency} onChange={e => setFormData({...formData, frequency: e.target.value})}>
            <option value="3 dias">3 días por semana</option>
            <option value="5 dias">5 días por semana</option>
          </select>
        </div>
        <div>
          <label>Fecha de Nacimiento</label>
          <input type="date" className="input-field" value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} />
        </div>
        <div>
          <label>Teléfono</label>
          <input className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
        </div>
        <div>
          <label>Email</label>
          <input type="email" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
        </div>
        <div style={{ gridColumn: 'span 2' }}>
          <label>Dirección</label>
          <input className="input-field" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
        </div>
        <div style={{ gridColumn: 'span 2' }}>
          <label>Contacto Emergencia</label>
          <input className="input-field" value={formData.emergencyContact} onChange={e => setFormData({...formData, emergencyContact: e.target.value})} />
        </div>
        <div style={{ gridColumn: 'span 2' }}>
          <label>Notas</label>
          <textarea className="input-field" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
        </div>
        <div style={{ gridColumn: 'span 2' }}>
          <label>Foto de Perfil</label>
          <input type="file" className="input-field" accept="image/*" onChange={e => setPhoto(e.target.files[0])} />
        </div>
        {initialData && (
          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} />
              Alumno Activo (Desmarcar para dar de baja)
            </label>
          </div>
        )}
        <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
          <button type="button" className="btn-secondary" onClick={onCancel}>Cancelar</button>
          <button type="submit" className="btn-primary">Guardar</button>
        </div>
      </form>
    );
  };

  const handleAddStudent = async (formData) => {
    try {
      const res = await fetch('/api/students', { method: 'POST', body: formData });
      if (res.ok) {
        const { student } = await res.json();
        // Agregamos con payments vacio
        setStudents([...students, { ...student, payments: [] }]);
        setIsAddingStudent(false);
      }
    } catch(e) {
      alert('Error agregando alumno');
    }
  };

  const handleEditStudent = async (formData) => {
    try {
      const res = await fetch(`/api/students/${selectedStudent.id}`, { method: 'PUT', body: formData });
      if (res.ok) {
        const { student } = await res.json();
        const updatedStudents = students.map(s => s.id === student.id ? { ...s, ...student } : s);
        setStudents(updatedStudents);
        setSelectedStudent(updatedStudents.find(s => s.id === student.id));
        setIsEditingStudent(false);
      }
    } catch(e) {
      alert('Error editando alumno');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: '300px' }}>
          <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
          <input 
            type="text" 
            className="input-field" 
            placeholder="Buscar por nombre o DNI..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-primary" onClick={() => setIsAddingStudent(true)}>
            <UserPlus size={20} /> Nuevo Alumno
          </button>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 500 }}>Nombre</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 500 }}>DNI</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 500 }}>Estado</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 500 }}>Frecuencia</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr 
                key={student.id} 
                onClick={() => setSelectedStudent(student)}
                style={{ borderBottom: '1px solid var(--border-color)', cursor: 'pointer', transition: 'background 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={{ padding: '1rem 1.5rem', fontWeight: 500, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {student.photoUrl ? (
                    <img src={student.photoUrl} alt="perfil" style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                      <User size={16} />
                    </div>
                  )}
                  {student.name}
                </td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{student.dni || '-'}</td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span className={`badge ${student.active ? 'success' : 'danger'}`}>
                    {student.active ? 'Activo' : 'Baja'}
                  </span>
                </td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{student.frequency || '-'}</td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No se encontraron alumnos con ese nombre.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL CREAR ALUMNO */}
      {isAddingStudent && (
        <div className="modal-overlay" onClick={() => setIsAddingStudent(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Agregar Nuevo Alumno</h2>
              <button onClick={() => setIsAddingStudent(false)} style={{ color: 'var(--text-muted)' }}><X size={24} /></button>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <StudentForm onSubmit={handleAddStudent} onCancel={() => setIsAddingStudent(false)} />
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE DETALLE DE ALUMNO */}
      {selectedStudent && (
        <div className="modal-overlay" onClick={() => { setSelectedStudent(null); setIsEditingStudent(false); }}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Ficha del Alumno</h2>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {!isEditingStudent && (
                  <button className="btn-secondary" onClick={() => setIsEditingStudent(true)} style={{ padding: '0.5rem 1rem' }}>
                    <Edit2 size={16} /> Editar
                  </button>
                )}
                <button onClick={() => { setSelectedStudent(null); setIsEditingStudent(false); }} style={{ color: 'var(--text-muted)' }}><X size={24} /></button>
              </div>
            </div>
            
            <div style={{ padding: '1.5rem' }}>
              {isEditingStudent ? (
                <StudentForm initialData={selectedStudent} onSubmit={handleEditStudent} onCancel={() => setIsEditingStudent(false)} />
              ) : (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                    {selectedStudent.photoUrl ? (
                      <img src={selectedStudent.photoUrl} alt="perfil" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                        <User size={40} />
                      </div>
                    )}
                    <div>
                      <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>{selectedStudent.name}</h3>
                      <span className={`badge ${selectedStudent.active ? 'success' : 'danger'}`} style={{ marginTop: '0.5rem', display: 'inline-block' }}>
                        {selectedStudent.active ? 'Activo' : 'Baja'}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                    <div><strong>DNI:</strong> {selectedStudent.dni || '-'}</div>
                    <div><strong>Peso:</strong> {selectedStudent.weight || '-'}</div>
                    <div><strong>Fecha Nacimiento:</strong> {selectedStudent.birthDate || '-'}</div>
                    <div><strong>Frecuencia:</strong> {selectedStudent.frequency || '-'}</div>
                    <div><strong>Teléfono:</strong> {selectedStudent.phone || '-'}</div>
                    <div><strong>Email:</strong> {selectedStudent.email || '-'}</div>
                    <div style={{ gridColumn: 'span 2' }}><strong>Dirección:</strong> {selectedStudent.address || '-'}</div>
                    <div style={{ gridColumn: 'span 2' }}><strong>Contacto Emergencia:</strong> {selectedStudent.emergencyContact || '-'}</div>
                    <div style={{ gridColumn: 'span 2' }}><strong>Notas:</strong> {selectedStudent.notes || '-'}</div>
                  </div>

                  <h4 style={{ fontWeight: 600, marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Historial de Pagos</h4>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginBottom: '2rem' }}>
                    <thead>
                      <tr>
                        <th style={{ padding: '0.5rem', color: 'var(--text-muted)' }}>Período</th>
                        <th style={{ padding: '0.5rem', color: 'var(--text-muted)' }}>Monto</th>
                        <th style={{ padding: '0.5rem', color: 'var(--text-muted)' }}>Estado</th>
                        <th style={{ padding: '0.5rem', color: 'var(--text-muted)' }}>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedStudent.payments.map(p => (
                        <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                          <td style={{ padding: '0.5rem' }}>{getMonthName(p.month)} {p.year}</td>
                          <td style={{ padding: '0.5rem' }}>${p.amount}</td>
                          <td style={{ padding: '0.5rem' }}>
                            <span className={`badge ${p.status === 'PAGO' ? 'success' : 'warning'}`}>{p.status}</span>
                          </td>
                          <td style={{ padding: '0.5rem' }}>
                            {p.status === 'PENDIENTE' && (
                              <button 
                                onClick={() => handleRegisterPayment(p.id)}
                                style={{ background: 'var(--success)', color: 'white', border: 'none', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                              >
                                <Check size={14} /> Registrar
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                      {selectedStudent.payments.length === 0 && (
                        <tr><td colSpan="4" style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)' }}>No hay pagos registrados.</td></tr>
                      )}
                    </tbody>
                  </table>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button className="btn-secondary" onClick={() => setSelectedStudent(null)}>Cerrar</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
