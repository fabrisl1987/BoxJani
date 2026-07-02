import { c as createComponent } from './astro-component_DrG7CVSk.mjs';
import 'piccolore';
import { o as renderComponent, h as renderTemplate, m as maybeRenderHead } from './server_BLgk-Kj2.mjs';
import { $ as $$Layout } from './Layout_BJeYgRgN.mjs';
import { jsxs, jsx, Fragment } from 'react/jsx-runtime';
import { useState, useMemo } from 'react';
import { Search, FileText, UserPlus, User, X, Edit2, Check } from 'lucide-react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { d as db, s as students, p as payments } from './index_CQZoM_4L.mjs';

function StudentsList({ initialStudents }) {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isAddingStudent, setIsAddingStudent] = useState(false);
  const [isEditingStudent, setIsEditingStudent] = useState(false);
  const filteredStudents = useMemo(() => {
    return students.filter(
      (s) => s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [students, searchTerm]);
  const getMonthName = (monthNum) => {
    const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    return months[monthNum - 1] || monthNum;
  };
  const generateGeneralPDF = () => {
    const doc = new jsPDF();
    doc.text("Listado General de Alumnos - Janibox", 14, 15);
    const tableData = filteredStudents.map((s) => [
      s.id,
      s.name,
      s.active ? "Activo" : "Baja",
      s.frequency || "N/A"
    ]);
    doc.autoTable({
      startY: 25,
      head: [["ID", "Nombre", "Estado", "Frecuencia"]],
      body: tableData
    });
    doc.save("listado_alumnos.pdf");
  };
  const generateStudentPDF = (student) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(`Ficha del Alumno: ${student.name}`, 14, 20);
    doc.setFontSize(12);
    doc.text(`Estado: ${student.active ? "Activo" : "De Baja"}`, 14, 30);
    doc.text(`DNI: ${student.dni || "No registrado"}`, 14, 38);
    doc.text(`Peso: ${student.weight || "No registrado"}`, 14, 46);
    doc.text(`Frecuencia: ${student.frequency || "No registrado"}`, 14, 54);
    doc.text(`Teléfono: ${student.phone || "No registrado"}`, 14, 62);
    doc.text(`Email: ${student.email || "No registrado"}`, 14, 70);
    doc.text("Historial de Pagos:", 14, 85);
    const paymentsData = student.payments.map((p) => [
      `${getMonthName(p.month)} ${p.year}`,
      `$${p.amount}`,
      p.status
    ]);
    doc.autoTable({
      startY: 90,
      head: [["Período", "Monto", "Estado"]],
      body: paymentsData
    });
    doc.save(`ficha_${student.name.replace(/\s+/g, "_")}.pdf`);
  };
  const handleRegisterPayment = async (paymentId) => {
    try {
      const res = await fetch(`/api/payments/${paymentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "PAGO" })
      });
      if (res.ok) {
        const updatedStudents = students.map((s) => {
          if (s.id === selectedStudent.id) {
            return {
              ...s,
              payments: s.payments.map((p) => p.id === paymentId ? { ...p, status: "PAGO" } : p)
            };
          }
          return s;
        });
        setStudents(updatedStudents);
        setSelectedStudent(updatedStudents.find((s) => s.id === selectedStudent.id));
      }
    } catch (e) {
      console.error(e);
      alert("Error registrando el pago");
    }
  };
  const StudentForm = ({ initialData, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
      name: initialData?.name || "",
      dni: initialData?.dni || "",
      weight: initialData?.weight || "",
      frequency: initialData?.frequency || "3 dias",
      birthDate: initialData?.birthDate || "",
      phone: initialData?.phone || "",
      email: initialData?.email || "",
      address: initialData?.address || "",
      notes: initialData?.notes || "",
      emergencyContact: initialData?.emergencyContact || "",
      active: initialData ? initialData.active : true
    });
    const [photo, setPhoto] = useState(null);
    const handleSubmit = async (e) => {
      e.preventDefault();
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        form.append(key, value);
      });
      if (photo) form.append("photo", photo);
      await onSubmit(form);
    };
    return /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }, children: [
      /* @__PURE__ */ jsxs("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ jsx("label", { children: "Nombre Completo" }),
        /* @__PURE__ */ jsx("input", { required: true, className: "input-field", value: formData.name, onChange: (e) => setFormData({ ...formData, name: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { children: "DNI" }),
        /* @__PURE__ */ jsx("input", { className: "input-field", value: formData.dni, onChange: (e) => setFormData({ ...formData, dni: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { children: "Peso" }),
        /* @__PURE__ */ jsx("input", { className: "input-field", value: formData.weight, onChange: (e) => setFormData({ ...formData, weight: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { children: "Frecuencia" }),
        /* @__PURE__ */ jsxs("select", { className: "input-field", value: formData.frequency, onChange: (e) => setFormData({ ...formData, frequency: e.target.value }), children: [
          /* @__PURE__ */ jsx("option", { value: "3 dias", children: "3 días por semana" }),
          /* @__PURE__ */ jsx("option", { value: "5 dias", children: "5 días por semana" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { children: "Fecha de Nacimiento" }),
        /* @__PURE__ */ jsx("input", { type: "date", className: "input-field", value: formData.birthDate, onChange: (e) => setFormData({ ...formData, birthDate: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { children: "Teléfono" }),
        /* @__PURE__ */ jsx("input", { className: "input-field", value: formData.phone, onChange: (e) => setFormData({ ...formData, phone: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { children: "Email" }),
        /* @__PURE__ */ jsx("input", { type: "email", className: "input-field", value: formData.email, onChange: (e) => setFormData({ ...formData, email: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ jsx("label", { children: "Dirección" }),
        /* @__PURE__ */ jsx("input", { className: "input-field", value: formData.address, onChange: (e) => setFormData({ ...formData, address: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ jsx("label", { children: "Contacto Emergencia" }),
        /* @__PURE__ */ jsx("input", { className: "input-field", value: formData.emergencyContact, onChange: (e) => setFormData({ ...formData, emergencyContact: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ jsx("label", { children: "Notas" }),
        /* @__PURE__ */ jsx("textarea", { className: "input-field", value: formData.notes, onChange: (e) => setFormData({ ...formData, notes: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ jsx("label", { children: "Foto de Perfil" }),
        /* @__PURE__ */ jsx("input", { type: "file", className: "input-field", accept: "image/*", onChange: (e) => setPhoto(e.target.files[0]) })
      ] }),
      initialData && /* @__PURE__ */ jsx("div", { style: { gridColumn: "span 2" }, children: /* @__PURE__ */ jsxs("label", { style: { display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }, children: [
        /* @__PURE__ */ jsx("input", { type: "checkbox", checked: formData.active, onChange: (e) => setFormData({ ...formData, active: e.target.checked }) }),
        "Alumno Activo (Desmarcar para dar de baja)"
      ] }) }),
      /* @__PURE__ */ jsxs("div", { style: { gridColumn: "span 2", display: "flex", justifyContent: "flex-end", gap: "1rem", marginTop: "1rem" }, children: [
        /* @__PURE__ */ jsx("button", { type: "button", className: "btn-secondary", onClick: onCancel, children: "Cancelar" }),
        /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-primary", children: "Guardar" })
      ] })
    ] });
  };
  const handleAddStudent = async (formData) => {
    try {
      const res = await fetch("/api/students", { method: "POST", body: formData });
      if (res.ok) {
        const { student } = await res.json();
        setStudents([...students, { ...student, payments: [] }]);
        setIsAddingStudent(false);
      }
    } catch (e) {
      alert("Error agregando alumno");
    }
  };
  const handleEditStudent = async (formData) => {
    try {
      const res = await fetch(`/api/students/${selectedStudent.id}`, { method: "PUT", body: formData });
      if (res.ok) {
        const { student } = await res.json();
        const updatedStudents = students.map((s) => s.id === student.id ? { ...s, ...student } : s);
        setStudents(updatedStudents);
        setSelectedStudent(updatedStudents.find((s) => s.id === student.id));
        setIsEditingStudent(false);
      }
    } catch (e) {
      alert("Error editando alumno");
    }
  };
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: "1.5rem", alignItems: "center" }, children: [
      /* @__PURE__ */ jsxs("div", { style: { position: "relative", width: "300px" }, children: [
        /* @__PURE__ */ jsx(Search, { style: { position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }, size: 20 }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            className: "input-field",
            placeholder: "Buscar alumno...",
            value: searchTerm,
            onChange: (e) => setSearchTerm(e.target.value),
            style: { paddingLeft: "2.5rem" }
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "1rem" }, children: [
        /* @__PURE__ */ jsxs("button", { className: "btn-secondary", onClick: generateGeneralPDF, children: [
          /* @__PURE__ */ jsx(FileText, { size: 20 }),
          " PDF General"
        ] }),
        /* @__PURE__ */ jsxs("button", { className: "btn-primary", onClick: () => setIsAddingStudent(true), children: [
          /* @__PURE__ */ jsx(UserPlus, { size: 20 }),
          " Nuevo Alumno"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "card", style: { padding: 0, overflow: "hidden" }, children: /* @__PURE__ */ jsxs("table", { style: { width: "100%", borderCollapse: "collapse", textAlign: "left" }, children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { style: { background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }, children: [
        /* @__PURE__ */ jsx("th", { style: { padding: "1rem 1.5rem", color: "var(--text-muted)", fontWeight: 500 }, children: "Nombre" }),
        /* @__PURE__ */ jsx("th", { style: { padding: "1rem 1.5rem", color: "var(--text-muted)", fontWeight: 500 }, children: "Estado" }),
        /* @__PURE__ */ jsx("th", { style: { padding: "1rem 1.5rem", color: "var(--text-muted)", fontWeight: 500 }, children: "Frecuencia" })
      ] }) }),
      /* @__PURE__ */ jsxs("tbody", { children: [
        filteredStudents.map((student) => /* @__PURE__ */ jsxs(
          "tr",
          {
            onClick: () => setSelectedStudent(student),
            style: { borderBottom: "1px solid #e2e8f0", cursor: "pointer", transition: "background 0.2s" },
            onMouseEnter: (e) => e.currentTarget.style.backgroundColor = "#f1f5f9",
            onMouseLeave: (e) => e.currentTarget.style.backgroundColor = "transparent",
            children: [
              /* @__PURE__ */ jsxs("td", { style: { padding: "1rem 1.5rem", fontWeight: 500, color: "var(--text-main)", display: "flex", alignItems: "center", gap: "0.75rem" }, children: [
                student.photoUrl ? /* @__PURE__ */ jsx("img", { src: student.photoUrl, alt: "perfil", style: { width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover" } }) : /* @__PURE__ */ jsx("div", { style: { width: "32px", height: "32px", borderRadius: "50%", background: "var(--primary-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)" }, children: /* @__PURE__ */ jsx(User, { size: 16 }) }),
                student.name
              ] }),
              /* @__PURE__ */ jsx("td", { style: { padding: "1rem 1.5rem" }, children: /* @__PURE__ */ jsx("span", { className: `badge ${student.active ? "success" : "danger"}`, children: student.active ? "Activo" : "Baja" }) }),
              /* @__PURE__ */ jsx("td", { style: { padding: "1rem 1.5rem", color: "var(--text-muted)" }, children: student.frequency || "-" })
            ]
          },
          student.id
        )),
        filteredStudents.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: "3", style: { padding: "2rem", textAlign: "center", color: "var(--text-muted)" }, children: "No se encontraron alumnos con ese nombre." }) })
      ] })
    ] }) }),
    isAddingStudent && /* @__PURE__ */ jsx("div", { className: "modal-overlay", onClick: () => setIsAddingStudent(false), children: /* @__PURE__ */ jsxs("div", { className: "modal-content", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxs("div", { style: { padding: "1.5rem", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ jsx("h2", { style: { fontSize: "1.25rem", fontWeight: 600 }, children: "Agregar Nuevo Alumno" }),
        /* @__PURE__ */ jsx("button", { onClick: () => setIsAddingStudent(false), style: { color: "var(--text-muted)" }, children: /* @__PURE__ */ jsx(X, { size: 24 }) })
      ] }),
      /* @__PURE__ */ jsx("div", { style: { padding: "1.5rem" }, children: /* @__PURE__ */ jsx(StudentForm, { onSubmit: handleAddStudent, onCancel: () => setIsAddingStudent(false) }) })
    ] }) }),
    selectedStudent && /* @__PURE__ */ jsx("div", { className: "modal-overlay", onClick: () => {
      setSelectedStudent(null);
      setIsEditingStudent(false);
    }, children: /* @__PURE__ */ jsxs("div", { className: "modal-content", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxs("div", { style: { padding: "1.5rem", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ jsx("h2", { style: { fontSize: "1.25rem", fontWeight: 600 }, children: "Ficha del Alumno" }),
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "1rem" }, children: [
          !isEditingStudent && /* @__PURE__ */ jsxs("button", { className: "btn-secondary", onClick: () => setIsEditingStudent(true), style: { padding: "0.5rem 1rem" }, children: [
            /* @__PURE__ */ jsx(Edit2, { size: 16 }),
            " Editar"
          ] }),
          /* @__PURE__ */ jsx("button", { onClick: () => {
            setSelectedStudent(null);
            setIsEditingStudent(false);
          }, style: { color: "var(--text-muted)" }, children: /* @__PURE__ */ jsx(X, { size: 24 }) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { style: { padding: "1.5rem" }, children: isEditingStudent ? /* @__PURE__ */ jsx(StudentForm, { initialData: selectedStudent, onSubmit: handleEditStudent, onCancel: () => setIsEditingStudent(false) }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "2rem" }, children: [
          selectedStudent.photoUrl ? /* @__PURE__ */ jsx("img", { src: selectedStudent.photoUrl, alt: "perfil", style: { width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover" } }) : /* @__PURE__ */ jsx("div", { style: { width: "80px", height: "80px", borderRadius: "50%", background: "var(--primary-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)" }, children: /* @__PURE__ */ jsx(User, { size: 40 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { style: { fontSize: "1.5rem", fontWeight: 700, margin: 0 }, children: selectedStudent.name }),
            /* @__PURE__ */ jsx("span", { className: `badge ${selectedStudent.active ? "success" : "danger"}`, style: { marginTop: "0.5rem", display: "inline-block" }, children: selectedStudent.active ? "Activo" : "Baja" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "2rem" }, children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: "DNI:" }),
            " ",
            selectedStudent.dni || "-"
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Peso:" }),
            " ",
            selectedStudent.weight || "-"
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Fecha Nacimiento:" }),
            " ",
            selectedStudent.birthDate || "-"
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Frecuencia:" }),
            " ",
            selectedStudent.frequency || "-"
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Teléfono:" }),
            " ",
            selectedStudent.phone || "-"
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Email:" }),
            " ",
            selectedStudent.email || "-"
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { gridColumn: "span 2" }, children: [
            /* @__PURE__ */ jsx("strong", { children: "Dirección:" }),
            " ",
            selectedStudent.address || "-"
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { gridColumn: "span 2" }, children: [
            /* @__PURE__ */ jsx("strong", { children: "Contacto Emergencia:" }),
            " ",
            selectedStudent.emergencyContact || "-"
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { gridColumn: "span 2" }, children: [
            /* @__PURE__ */ jsx("strong", { children: "Notas:" }),
            " ",
            selectedStudent.notes || "-"
          ] })
        ] }),
        /* @__PURE__ */ jsx("h4", { style: { fontWeight: 600, marginBottom: "1rem", borderBottom: "1px solid #e2e8f0", paddingBottom: "0.5rem" }, children: "Historial de Pagos" }),
        /* @__PURE__ */ jsxs("table", { style: { width: "100%", borderCollapse: "collapse", textAlign: "left", marginBottom: "2rem" }, children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { style: { padding: "0.5rem", color: "var(--text-muted)" }, children: "Período" }),
            /* @__PURE__ */ jsx("th", { style: { padding: "0.5rem", color: "var(--text-muted)" }, children: "Monto" }),
            /* @__PURE__ */ jsx("th", { style: { padding: "0.5rem", color: "var(--text-muted)" }, children: "Estado" }),
            /* @__PURE__ */ jsx("th", { style: { padding: "0.5rem", color: "var(--text-muted)" }, children: "Acción" })
          ] }) }),
          /* @__PURE__ */ jsxs("tbody", { children: [
            selectedStudent.payments.map((p) => /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid #e2e8f0" }, children: [
              /* @__PURE__ */ jsxs("td", { style: { padding: "0.5rem" }, children: [
                getMonthName(p.month),
                " ",
                p.year
              ] }),
              /* @__PURE__ */ jsxs("td", { style: { padding: "0.5rem" }, children: [
                "$",
                p.amount
              ] }),
              /* @__PURE__ */ jsx("td", { style: { padding: "0.5rem" }, children: /* @__PURE__ */ jsx("span", { className: `badge ${p.status === "PAGO" ? "success" : "warning"}`, children: p.status }) }),
              /* @__PURE__ */ jsx("td", { style: { padding: "0.5rem" }, children: p.status === "PENDIENTE" && /* @__PURE__ */ jsxs(
                "button",
                {
                  onClick: () => handleRegisterPayment(p.id),
                  style: { background: "var(--success)", color: "white", border: "none", padding: "0.25rem 0.75rem", borderRadius: "4px", fontSize: "0.75rem", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "0.25rem" },
                  children: [
                    /* @__PURE__ */ jsx(Check, { size: 14 }),
                    " Registrar"
                  ]
                }
              ) })
            ] }, p.id)),
            selectedStudent.payments.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: "4", style: { padding: "1rem", textAlign: "center", color: "var(--text-muted)" }, children: "No hay pagos registrados." }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: "1rem" }, children: [
          /* @__PURE__ */ jsx("button", { className: "btn-secondary", onClick: () => setSelectedStudent(null), children: "Cerrar" }),
          /* @__PURE__ */ jsxs("button", { className: "btn-primary", onClick: () => generateStudentPDF(selectedStudent), children: [
            /* @__PURE__ */ jsx(FileText, { size: 18 }),
            " Generar PDF Alumno"
          ] })
        ] })
      ] }) })
    ] }) })
  ] });
}

const $$Alumnos = createComponent(async ($$result, $$props, $$slots) => {
  const allStudents = await db.select().from(students);
  const allPayments = await db.select().from(payments);
  const studentsWithPayments = allStudents.map((student) => ({
    ...student,
    payments: allPayments.filter((p) => p.studentId === student.id).sort((a, b) => b.month - a.month)
  }));
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Alumnos" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="page-header"> <h1 class="page-title">Gestión de Alumnos</h1> </div>  ${renderComponent($$result2, "StudentsList", StudentsList, { "client:load": true, "initialStudents": studentsWithPayments, "client:component-hydration": "load", "client:component-path": "C:/Users/FabriSL/Desktop/boxeo_page/src/components/StudentsList", "client:component-export": "default" })} ` })}`;
}, "C:/Users/FabriSL/Desktop/boxeo_page/src/pages/alumnos.astro", void 0);

const $$file = "C:/Users/FabriSL/Desktop/boxeo_page/src/pages/alumnos.astro";
const $$url = "/alumnos";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Alumnos,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
