import { useEffect, useState } from "react";
import {
  obtenerAtencion,
  actualizarAtencion,
  guardarDiagnosticoHospitalario,

  agregarDiagnosticoBucal,
  inactivarDiagnosticoBucal,
} from "../services/atencionesService";
import {
  listarAseguradoras,
  type AseguradoraBackend,
} from "../services/aseguradorasService";
import {
  listarProfesionales,
  type ProfesionalBackend,
} from "../services/profesionalesService";


import {
  listarCie10,
  type Cie10Backend,
} from "../services/cie10Service";

interface Props {
  attentionId: string;
  onNavigate: (page: string, extra?: any) => void;
}

export default function AttentionDetail({ attentionId, onNavigate }: Props) {
  const [attention, setAttention] = useState<any>(null);
  const [editandoPlan, setEditandoPlan] = useState(false);
  const [planTratamiento, setPlanTratamiento] = useState("");
  const [guardandoPlan, setGuardandoPlan] = useState(false);
  const [editando, setEditando] = useState(false);
  const [guardando, setGuardando] = useState(false);

  const [aseguradoras, setAseguradoras] = useState<AseguradoraBackend[]>([]);
  const [profesionales, setProfesionales] = useState<ProfesionalBackend[]>([]);
  // Edición del diagnóstico hospitalario
  const [editandoHospitalario, setEditandoHospitalario] = useState(false);
  const [busquedaHospitalaria, setBusquedaHospitalaria] = useState("");
  const [opcionesHospitalarias, setOpcionesHospitalarias] = useState<Cie10Backend[]>([]);
  const [codigoHospitalario, setCodigoHospitalario] = useState("");
  const [descripcionHospitalaria, setDescripcionHospitalaria] = useState("");
  const [guardandoHospitalario, setGuardandoHospitalario] = useState(false);


  // Edición de diagnósticos bucales

  const [busquedaBucal, setBusquedaBucal] = useState("");
  const [opcionesBucales, setOpcionesBucales] = useState<Cie10Backend[]>([]);
  const [codigosBucales, setCodigosBucales] = useState<string[]>([]);
  const [descripcionesBucales, setDescripcionesBucales] = useState<Record<string, string>>({});
  const [agregandoDiagnosticosBucales, setAgregandoDiagnosticosBucales] = useState(false);
  const [guardandoBucal, setGuardandoBucal] = useState(false);
  const [errorBucal, setErrorBucal] = useState(false);
  useEffect(() => {
    let activo = true;

    const buscar = async () => {
      if (!busquedaHospitalaria.trim()) {
        setOpcionesHospitalarias([]);
        return;
      }

      try {
        const respuesta = await listarCie10(busquedaHospitalaria, false);
        if (activo) setOpcionesHospitalarias(respuesta.items);
      } catch (error) {
        console.error("Error buscando CIE-10:", error);
      }
    };

    buscar();

    return () => {
      activo = false;
    };
  }, [busquedaHospitalaria]);

  useEffect(() => {
    let activo = true;

    const buscar = async () => {
      if (!busquedaBucal.trim()) {
        setOpcionesBucales([]);
        return;
      }

      try {
        const respuesta = await listarCie10(busquedaBucal, true);
        if (activo) setOpcionesBucales(respuesta.items);
      } catch (error) {
        console.error("Error buscando diagnósticos bucales:", error);
      }
    };

    buscar();

    return () => {
      activo = false;
    };
  }, [busquedaBucal]);

  const [formulario, setFormulario] = useState({
    fecha_atencion: "",
    hora_atencion: "",
    id_aseguradora: "",
    ubicacion: "",
    id_profesional: "",
    plan_tratamiento: "",
    observaciones: "",
  });

  useEffect(() => {
    const cargarCatalogos = async () => {
      try {
        const [respuestaAseguradoras, respuestaProfesionales] =
          await Promise.all([
            listarAseguradoras(true),
            listarProfesionales(),
          ]);

        setAseguradoras(respuestaAseguradoras);
        setProfesionales(respuestaProfesionales);
      } catch (error) {
        console.error("Error al cargar catálogos:", error);
      }
    };

    cargarCatalogos();
  }, []);

  const iniciarEdicion = () => {
    if (!attention) return;

    const aseguradoraActual = aseguradoras.find(
      a => a.nombre === attention.aseguradora
    );

    const profesionalActual = profesionales.find(
      p => p.nombre === attention.profesional
    );

    setFormulario({
      fecha_atencion: attention.fecha_atencion || "",
      hora_atencion: attention.hora_atencion?.slice(0, 5) || "",
      id_aseguradora: aseguradoraActual
        ? String(aseguradoraActual.id)
        : "",
      ubicacion: attention.ubicacion || "",
      id_profesional: profesionalActual
        ? String(profesionalActual.id_profesional)
        : "",
      plan_tratamiento: attention.plan_tratamiento || "",
      observaciones: attention.observaciones || "",
    });

    setEditando(true);
  };

  const handleGuardarEdicion = async () => {
    try {
      setGuardando(true);

      const datos: any = {
        fecha_atencion: formulario.fecha_atencion,
        hora_atencion: formulario.hora_atencion
          ? `${formulario.hora_atencion}:00`
          : null,
        ubicacion: formulario.ubicacion,
        plan_tratamiento: formulario.plan_tratamiento,
        observaciones: formulario.observaciones,
      };

      if (formulario.id_aseguradora) {
        datos.id_aseguradora = Number(formulario.id_aseguradora);
      }

      if (formulario.id_profesional) {
        datos.id_profesional = Number(formulario.id_profesional);
      }

      const respuesta = await actualizarAtencion(attentionId, datos);

      setAttention(respuesta);
      setEditando(false);
      setEditandoPlan(false);

      
    } catch (error) {
      console.error("Error al actualizar la atención:", error);
      
    } finally {
      setGuardando(false);
    }
  };



  useEffect(() => {
    const cargarAtencion = async () => {
      try {
        const respuesta = await obtenerAtencion(attentionId);
        setAttention(respuesta);
      } catch (error) {
        console.error("Error al cargar atención:", error);
      }
    };

    cargarAtencion();
  }, [attentionId]);
  const handleGuardarPlan = async () => {
    try {
      setGuardandoPlan(true);

      const respuesta = await actualizarAtencion(attentionId, {
        plan_tratamiento: planTratamiento.trim(),
      });

      if (respuesta) {
        setAttention(respuesta);
      }

      setEditandoPlan(false);
    } catch (error) {
      console.error("Error al actualizar el plan de tratamiento:", error);
      
    } finally {
      setGuardandoPlan(false);
    }
  };

  if (!attention) {
    return <div style={{ padding: 32 }}>Cargando atención...</div>;
  }


  // Iniciar edición del diagnóstico hospitalario
  const iniciarEdicionHospitalaria = () => {
    const diagnostico = attention.diagnostico_hospitalario;

    setCodigoHospitalario(diagnostico?.codigo?.cod_4 || "");
    setDescripcionHospitalaria(
      diagnostico?.descripcion_original ||
      diagnostico?.codigo?.descripcion ||
      ""
    );

    setBusquedaHospitalaria("");
    setEditandoHospitalario(true);
  };

  // Guardar diagnóstico hospitalario
  const handleGuardarHospitalario = async () => {
    if (!codigoHospitalario) {
      
      return;
    }

    try {
      setGuardandoHospitalario(true);

      const respuesta = await guardarDiagnosticoHospitalario(
        attentionId,
        {
          descripcion_original: descripcionHospitalaria,
          cod_4: codigoHospitalario,
        }
      );

      setAttention(respuesta);
      setEditandoHospitalario(false);
      setBusquedaHospitalaria("");

      
    } catch (error) {
      console.error("Error al guardar diagnóstico hospitalario:", error);
      
    } finally {
      setGuardandoHospitalario(false);
    }
  };

  // Iniciar edición de un diagnóstico bucal


  const iniciarNuevoDiagnosticoBucal = () => {
    setAgregandoDiagnosticosBucales(true);
    setCodigosBucales([]);
    setBusquedaBucal("");
    setDescripcionesBucales({});
  };

  const cancelarEdicionBucal = () => {
    setAgregandoDiagnosticosBucales(false);
    setCodigosBucales([]);
    setBusquedaBucal("");
    setDescripcionesBucales({});
  };

  // Seleccionar código
  const seleccionarCodigoBucal = (codigo: string) => {
    const opcion = opcionesBucales.find(item => item.cod_4 === codigo);

    setCodigosBucales(prev =>
      prev.includes(codigo) ? prev : [...prev, codigo]
    );

    if (opcion) {
      setDescripcionesBucales(prev => ({
        ...prev,
        [codigo]: opcion.descripcion_4
      }));
    }

    setBusquedaBucal("");
  };

  // Guardar diagnóstico bucal
  const handleGuardarBucal = async () => {
    if (codigosBucales.length === 0) {
    setErrorBucal(true);
    return;
  }

  setErrorBucal(false);

    try {
      setGuardandoBucal(true);

      // Cada código se guarda como una tarjeta independiente
      for (const codigo of codigosBucales) {
        const respuesta = await listarCie10(codigo, true);
        const opcion = respuesta.items.find(item => item.cod_4 === codigo);

        if (!opcion) {
          throw new Error(`No se encontró el diagnóstico ${codigo}.`);
        }

        await agregarDiagnosticoBucal(attentionId, {
          descripcion: opcion.descripcion_4,
          codigos: [codigo],
        });
      }



      const actualizada = await obtenerAtencion(attentionId);
      setAttention(actualizada);
      cancelarEdicionBucal();

      
    } catch (error) {
      console.error("Error al guardar diagnósticos bucales:", error);
      
    } finally {
      setGuardandoBucal(false);
    }
  };

  // Retirar diagnóstico bucal
  // Retirar diagnóstico bucal
const handleInactivarBucal = async (id: string) => {
  try {
    await inactivarDiagnosticoBucal(id);

    const actualizada = await obtenerAtencion(attentionId);
    setAttention(actualizada);
  } catch (error) {
    console.error("Error al retirar diagnóstico bucal:", error);
  }
};
  return (
    <div style={{ padding: "32px 36px", maxWidth: 1000, width: "100%" }}>
      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, fontSize: 13, color: "#6b7280" }}>
        <button onClick={() => onNavigate("patients")} style={{ background: "none", border: "none", color: "#1a3557", cursor: "pointer", fontWeight: 500, fontSize: 13, padding: 0, fontFamily: "inherit" }}>Pacientes</button>
        <span>›</span>
        <button onClick={() => onNavigate("patient-detail", { patientId: attention.paciente?.id_paciente })} style={{ background: "none", border: "none", color: "#1a3557", cursor: "pointer", fontWeight: 500, fontSize: 13, padding: 0, fontFamily: "inherit" }}>{attention.paciente?.nombre}</button>
        <span>›</span>
        <span>Atención {attention.codigo_atencion}</span>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        {!editando && (
          <button className="btn-secondary" onClick={iniciarEdicion}>
            ✏️ Editar atención
          </button>
        )}

        <button
          className="btn-primary"
          onClick={() =>
            onNavigate("images", {
              patientId: attention.paciente?.id_paciente,
            })
          }
        >
          Ver imágenes ({attention.imagenes?.length || 0})
        </button>
      </div>

      {/* Meta info */}
      <div className="card" style={{ padding: "20px 24px", marginBottom: 20 }}>
        <h3 className="section-title" style={{ marginBottom: 16 }}>Información general</h3>





        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {[
            { label: "Fecha de atención", value: attention.fecha_atencion, icon: "📅" },
            { label: "Paciente", value: attention.paciente?.nombre, icon: "👤" },
            { label: "Documento", value: attention.paciente?.documento_identidad, icon: "🪪" },
            { label: "Aseguradora", value: attention.aseguradora, icon: "🏢" },
            { label: "Ubicación", value: attention.ubicacion, icon: "📍" },
            { label: "Profesional", value: attention.profesional, icon: "👨‍⚕️" },
          ].map(field => (
            <div key={field.label}>
              <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 600, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.04em" }}>{field.label}</p>
              <p style={{ margin: 0, fontSize: 14, color: "#1f2937", fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                <span>{field.icon}</span>{field.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Diagnóstico hospitalario */}
        <div className="card" style={{ padding: "20px 24px" }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14
          }}>
            <h3 className="section-title" style={{ margin: 0 }}>
              Diagnóstico hospitalario
            </h3>

            {!editandoHospitalario && (
              <button
                onClick={iniciarEdicionHospitalaria}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#2563eb",
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: 600
                }}
              >
                Editar
              </button>
            )}
          </div>

          {editandoHospitalario ? (
            <div>
              <label style={{ fontSize: 13, fontWeight: 600 }}>
                Buscar código CIE-10
              </label>

              <input
                value={busquedaHospitalaria}
                onChange={e => setBusquedaHospitalaria(e.target.value)}
                placeholder="Buscar código o diagnóstico..."
                style={{
                  width: "100%",
                  padding: 10,
                  border: "1px solid #ddd",
                  borderRadius: 8,
                  marginTop: 6,
                  boxSizing: "border-box"
                }}
              />

              {busquedaHospitalaria && (
                <div style={{
                  maxHeight: 160,
                  overflowY: "auto",
                  border: "1px solid #ddd",
                  borderRadius: 6,
                  marginTop: 4
                }}>
                  {opcionesHospitalarias.map(option => (
                    <div
                      key={option.cod_4}
                      onClick={() => {
                        setCodigoHospitalario(option.cod_4);
                        setDescripcionHospitalaria(option.descripcion_4);
                        setBusquedaHospitalaria("");
                      }}
                      style={{
                        padding: 10,
                        cursor: "pointer",
                        fontSize: 13
                      }}
                    >
                      <strong>{option.cod_4}</strong> - {option.descripcion_4}
                    </div>
                  ))}

                  {opcionesHospitalarias.length === 0 && (
                    <p style={{ padding: 10, fontSize: 12 }}>
                      No se encontraron resultados.
                    </p>
                  )}
                </div>
              )}

              {codigoHospitalario && (
                <div style={{
                  marginTop: 12,
                  padding: 12,
                  background: "#eff6ff",
                  borderRadius: 8,
                  border: "1px solid #bfdbfe"
                }}>
                  <strong>{codigoHospitalario}</strong>
                  <p style={{ margin: "5px 0 0", fontSize: 13 }}>
                    {descripcionHospitalaria}
                  </p>
                </div>
              )}

              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 8,
                marginTop: 14
              }}>
                <button
                  className="btn-secondary"
                  onClick={() => {
                    setEditandoHospitalario(false);
                    setBusquedaHospitalaria("");
                  }}
                  disabled={guardandoHospitalario}
                >
                  Cancelar
                </button>

                <button
                  className="btn-primary"
                  onClick={handleGuardarHospitalario}
                  disabled={guardandoHospitalario}
                >
                  {guardandoHospitalario ? "Guardando..." : "Guardar"}
                </button>
              </div>
            </div>
          ) : (
            <div style={{
              padding: "16px 18px",
              borderRadius: 10,
              background: "#eff6ff",
              border: "1px solid #bfdbfe"
            }}>
              <strong>
                {attention.diagnostico_hospitalario?.codigo?.cod_4 || "Sin código"}
              </strong>

              <p style={{ margin: "6px 0", fontSize: 14 }}>
                {attention.diagnostico_hospitalario?.codigo?.descripcion ||
                  attention.diagnostico_hospitalario?.descripcion_original ||
                  "Sin descripción"}
              </p>

              <p style={{
                margin: 0,
                fontSize: 12,
                color: "#6b7280"
              }}>
                Clasificación CIE-10
              </p>
            </div>
          )}
        </div>



        {/* Diagnósticos bucales */}
        <div className="card" style={{ padding: "20px 24px" }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14
          }}>
            <h3 className="section-title" style={{ margin: 0 }}>
              Diagnósticos bucales
            </h3>

            <button
              onClick={iniciarNuevoDiagnosticoBucal}
              disabled={agregandoDiagnosticosBucales}
              style={{
                border: "none",
                background: "transparent",
                color: "#2563eb",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600
              }}
            >
              + Agregar
            </button>
          </div>

          {agregandoDiagnosticosBucales && (
            <div style={{ padding: 12, border: "1px solid #bfdbfe", borderRadius: 8 }}>
              <label>Buscar diagnóstico bucal</label>
              <input
  value={busquedaBucal}
  onChange={e => {
    setBusquedaBucal(e.target.value);
    setErrorBucal(false);
  }}
  placeholder="Buscar código o diagnóstico..."
  style={{
    width: "100%",
    padding: 10,
    border: errorBucal ? "1px solid #dc2626" : "1px solid #ddd",
    borderRadius: 8,
    boxSizing: "border-box",
    outlineColor: errorBucal ? "#dc2626" : undefined
  }}
/>

{errorBucal && (
  <p style={{
    color: "#dc2626",
    fontSize: 12,
    margin: "5px 0 0"
  }}>
    Debe agregar un diagnóstico bucal.
  </p>
)}

              {busquedaBucal && codigosBucales.length === 0 && (
                <div style={{
                  maxHeight: 130,
                  overflowY: "auto",
                  border: "1px solid #ddd",
                  borderRadius: 6
                }}>
                  {opcionesBucales.map(option => (
                    <div
                      key={option.cod_4}
                      onClick={() => {
                        if (codigosBucales.length === 0) {
                          seleccionarCodigoBucal(option.cod_4);
                        }
                      }}
                      style={{ padding: 10, cursor: "pointer", fontSize: 12 }}
                    >
                      <strong>{option.cod_4}</strong> - {option.descripcion_4}
                    </div>
                  ))}

                  {opcionesBucales.length === 0 && (
                    <p style={{ padding: 10, fontSize: 12 }}>
                      No se encontraron resultados.
                    </p>
                  )}
                </div>
              )}

              {codigosBucales.slice(0, 1).map(codigo => {
                const opcion = opcionesBucales.find(item => item.cod_4 === codigo);

                return (
                  <div key={codigo} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: 6,
                    fontSize: 12
                  }}>
                    <span>
                      <strong>{codigo}</strong> - {descripcionesBucales[codigo] || ""}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCodigosBucales(prev =>
                        prev.filter(c => c !== codigo)
                      )}
                    >
                      ×
                    </button>
                  </div>
                );
              })}

              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 12 }}>
                <button className="btn-secondary" onClick={cancelarEdicionBucal}>
                  Cancelar
                </button>
                <button className="btn-primary" onClick={handleGuardarBucal} disabled={guardandoBucal}>
                  {guardandoBucal ? "Guardando..." : "Agregar diagnóstico"}
                </button>
              </div>
            </div>
          )}

          {(attention.diagnosticos_bucales || []).map((d: any) => (
            <div key={d.id_diagnostico_bucal} style={{
              padding: 12,
              marginBottom: 10,
              borderRadius: 8,
              border: "1px solid #e5e7eb"
            }}>
              <>
              {d.codigos?.map((codigo: any) => (
                  <div
                    key={codigo.cod_4}
                    style={{
                      fontSize: 12,
                      color: "#6b7280",
                      marginTop: 5
                    }}
                  >
                    <strong>{codigo.cod_4}</strong> 
                  </div>
                ))}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}>
                  <strong style={{ fontSize: 13 }}>
                    {d.descripcion}
                  </strong>

                  <button
                    onClick={() => handleInactivarBucal(d.id_diagnostico_bucal)}
                    disabled={agregandoDiagnosticosBucales}
                    style={{
                      border: "none",
                      background: "none",
                      color: "#dc2626",
                      cursor: "pointer"
                    }}
                  >
                    Retirar
                  </button>
                </div>

                
              </>
            </div>
          ))}



          {(attention.diagnosticos_bucales || []).length === 0 &&
            !agregandoDiagnosticosBucales && (
              <p style={{ fontSize: 13, color: "#6b7280" }}>
                No hay diagnósticos bucales registrados.
              </p>
            )}
        </div>
        {/* Plan de tratamiento y observaciones clínicas */}
        <div
  className="card"
  style={{
    gridColumn: "1 / -1",
    padding: "20px 24px",
    marginBottom: 0,
    minWidth: 0,
    boxSizing: "border-box",
    overflow: "hidden"
  }}
>
          {/* Plan de tratamiento */}
          <div style={{ minWidth: 0 }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8
            }}>
              <p style={{
                margin: 0,
                fontSize: 11,
                fontWeight: 600,
                color: "#9ca3af",
                textTransform: "uppercase"
              }}>
                Plan de tratamiento
              </p>

              {!editandoPlan && (
                <button
                  onClick={() => {
                    setPlanTratamiento(attention.plan_tratamiento || "");
                    setEditandoPlan(true);
                  }}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "#2563eb",
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: 600,
                    flexShrink: 0
                  }}
                >
                  Editar
                </button>
              )}
            </div>

            {editandoPlan ? (
              <>
                <textarea
                  value={planTratamiento}
                  onChange={e => setPlanTratamiento(e.target.value)}
                  rows={3}
                  style={{
                    width: "100%",
                    maxWidth: "100%",
                    padding: 8,
                    border: "1px solid #d1d5db",
                    borderRadius: 6,
                    resize: "vertical",
                    fontSize: 13,
                    boxSizing: "border-box"
                  }}
                />

                <div style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 8,
                  marginTop: 8
                }}>
                  <button
                    onClick={() => setEditandoPlan(false)}
                    disabled={guardandoPlan}
                    className="btn-secondary"
                  >
                    Cancelar
                  </button>

                  <button
                    onClick={handleGuardarPlan}
                    disabled={guardandoPlan}
                    className="btn-primary"
                  >
                    {guardandoPlan ? "Guardando..." : "Guardar"}
                  </button>
                </div>
              </>
            ) : (
              <p style={{
                margin: 0,
                fontSize: 13,
                color: "#374151",
                fontWeight: 500,
                overflowWrap: "anywhere",
                whiteSpace: "pre-wrap"
              }}>
                {attention.plan_tratamiento || "Sin plan de tratamiento"}
              </p>
            )}
          </div>

          {/* Separador */}
          <div style={{
            borderTop: "1px solid #e5e7eb",
            margin: "18px 0"
          }} />

          {/* Observaciones clínicas */}
          <div style={{ minWidth: 0 }}>
            <h3 className="section-title" style={{ marginTop: 0 }}>
              Observaciones clínicas
            </h3>

            <p style={{
              margin: 0,
              fontSize: 14,
              color: "#374151",
              lineHeight: 1.7,
              padding: "14px 16px",
              background: "#f9fafb",
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              overflowWrap: "anywhere",
              whiteSpace: "pre-wrap",
              boxSizing: "border-box",
              maxWidth: "100%"
            }}>
              {attention.observaciones || "Sin observaciones"}
            </p>
          </div>
        </div>





        {/* Image preview strip */}
        <div
  className="card"
  style={{
    gridColumn: "1 / -1",
    padding: "20px 24px",
    minWidth: 0,
    boxSizing: "border-box"
  }}
>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h3 className="section-title" style={{ margin: 0 }}>
              Imágenes clínicas ({attention.imagenes?.length || 0})
            </h3>
            <button className="btn-ghost" onClick={() => onNavigate("images", { patientId: attention.paciente?.id_paciente })}>Ver galería completa →</button>
          </div>
          <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4 }}>
            {(attention.imagenes || []).slice(0, 4).map((img: any, i: number) => (
              <div key={i} style={{
                width: 120, height: 90, borderRadius: 8, overflow: "hidden",
                flexShrink: 0, background: "#f3f4f6", position: "relative",
                cursor: "pointer",
              }} onClick={() => onNavigate("images", { patientId: attention.paciente?.id_paciente })}>
                <img
                  src={img.url}
                  alt={img.nombre_archivo}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <div style={{ position: "absolute", bottom: 4, right: 4, background: "rgba(0,0,0,0.5)", color: "white", fontSize: 10, padding: "2px 6px", borderRadius: 4 }}>
                  IMG {String(i + 1).padStart(3, "0")}
                </div>
              </div>
            ))}
            {(attention.imagenes?.length || 0) > 4 && (
              <div style={{
                width: 120, height: 90, borderRadius: 8,
                background: "#1a3557", display: "flex", alignItems: "center", justifyContent: "center",
                color: "white", fontSize: 20, fontWeight: 700, flexShrink: 0, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }} onClick={() => onNavigate("images", { patientId: attention.paciente?.id_paciente })}>
                ++{attention.imagenes.length - 4}
              </div>
            )}
          </div>
        </div>
        {editando && (
          <div
            className="modal-overlay"
            onClick={() => !guardando && setEditando(false)}
          >
            <div
              className="modal-content"
              style={{ width: 520, maxWidth: "95vw" }}
              onClick={e => e.stopPropagation()}
            >
              {/* Encabezado */}
              <div style={{
                padding: "24px 28px",
                borderBottom: "1px solid #f3f4f6",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
                <div>
                  <h2 style={{
                    margin: 0,
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#1a3557",
                    fontFamily: "'DM Sans', sans-serif",
                  }}>
                    Editar Atención
                  </h2>
                  <p style={{
                    margin: "5px 0 0",
                    fontSize: 12,
                    color: "#9ca3af",
                  }}>
                    {attention.codigo_atencion}
                  </p>
                </div>

                <button
                  onClick={() => setEditando(false)}
                  disabled={guardando}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#9ca3af",
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Formulario */}
              <div style={{
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
                maxHeight: "75vh",
                overflowY: "auto",
              }}>

                {/* Fecha y hora */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                }}>
                  <div>
                    <label style={{
                      display: "block",
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#374151",
                      marginBottom: 6,
                    }}>
                      Fecha
                    </label>
                    <input
                      className="input-field"
                      type="date"
                      value={formulario.fecha_atencion}
                      onChange={e => setFormulario({
                        ...formulario,
                        fecha_atencion: e.target.value,
                      })}
                    />
                  </div>

                  <div>
                    <label style={{
                      display: "block",
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#374151",
                      marginBottom: 6,
                    }}>
                      Hora
                    </label>
                    <input
                      className="input-field"
                      type="time"
                      value={formulario.hora_atencion}
                      onChange={e => setFormulario({
                        ...formulario,
                        hora_atencion: e.target.value,
                      })}
                    />
                  </div>
                </div>

                {/* Paciente: solo lectura */}
                <div>
                  <label style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#374151",
                    marginBottom: 6,
                  }}>
                    Paciente
                  </label>
                  <input
                    className="select-field"
                    value={`${attention.paciente?.nombre || ""} - ${attention.paciente?.documento_identidad || ""}`}
                    disabled
                    style={{
                      background: "#f9fafb",
                      color: "#6b7280",
                      cursor: "not-allowed",
                    }}
                  />
                </div>

                {/* Aseguradora */}
                <div>
                  <label style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#374151",
                    marginBottom: 6,
                  }}>
                    Aseguradora
                  </label>
                  <select
                    className="select-field"
                    value={formulario.id_aseguradora}
                    onChange={e => setFormulario({
                      ...formulario,
                      id_aseguradora: e.target.value,
                    })}
                  >
                    <option value="">Seleccionar aseguradora</option>
                    {aseguradoras.map(a => (
                      <option key={a.id} value={a.id}>
                        {a.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Profesional */}
                <div>
                  <label style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#374151",
                    marginBottom: 6,
                  }}>
                    Profesional
                  </label>
                  <select
                    className="select-field"
                    value={formulario.id_profesional}
                    onChange={e => setFormulario({
                      ...formulario,
                      id_profesional: e.target.value,
                    })}
                  >
                    <option value="">Seleccionar profesional</option>
                    {profesionales.map(p => (
                      <option
                        key={p.id_profesional}
                        value={p.id_profesional}
                      >
                        {p.nombre}
                        {p.especializacion ? ` - ${p.especializacion}` : ""}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Ubicación */}
                <div>
                  <label style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#374151",
                    marginBottom: 6,
                  }}>
                    Ubicación
                  </label>
                  <input
                    className="input-field"
                    type="text"
                    placeholder="Ej. Bloque, piso y habitación..."
                    value={formulario.ubicacion}
                    onChange={e => setFormulario({
                      ...formulario,
                      ubicacion: e.target.value,
                    })}
                  />
                </div>

                {/* Plan de tratamiento */}
                <div>
                  <label style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#374151",
                    marginBottom: 6,
                  }}>
                    Plan de tratamiento
                  </label>
                  <textarea
                    className="input-field"
                    rows={3}
                    placeholder="Escribe el plan de tratamiento..."
                    value={formulario.plan_tratamiento}
                    onChange={e => setFormulario({
                      ...formulario,
                      plan_tratamiento: e.target.value,
                    })}
                    style={{ resize: "vertical" }}
                  />
                </div>

                {/* Observaciones */}
                <div>
                  <label style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#374151",
                    marginBottom: 6,
                  }}>
                    Observaciones
                  </label>
                  <textarea
                    className="input-field"
                    rows={3}
                    placeholder="Escribe las observaciones..."
                    value={formulario.observaciones}
                    onChange={e => setFormulario({
                      ...formulario,
                      observaciones: e.target.value,
                    })}
                    style={{ resize: "vertical" }}
                  />
                </div>

                {/* Botones */}
                <div style={{
                  display: "flex",
                  gap: 12,
                  paddingTop: 8,
                }}>
                  <button
                    className="btn-primary"
                    onClick={handleGuardarEdicion}
                    disabled={guardando}
                    style={{ flex: 1, justifyContent: "center" }}
                  >
                    {guardando ? "Guardando..." : "Guardar cambios"}
                  </button>

                  <button
                    className="btn-secondary"
                    onClick={() => setEditando(false)}
                    disabled={guardando}
                    style={{ flex: 1, justifyContent: "center" }}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
