
import { apiRequest } from "./api";

export interface AtencionListado {
  id_atencion: string;
  codigo_atencion: string;
  fecha_atencion: string;
  hora_atencion: string | null;
  paciente: {
    id_paciente: string;
    codigo: string;
    nombre: string;
    documento_identidad: string;
  };
  aseguradora: string | null;
  profesional: string | null;
  diagnosticos_hospitalarios: string[];
  diagnosticos_bucales: string[];
  total_imagenes: number;
}
export interface AtencionDetalle {
  id_atencion: string;
  codigo_atencion: string;
  fecha_atencion: string;
  hora_atencion: string | null;
  aseguradora: string | null;
  ubicacion: string | null;
  profesional: string | null;
  plan_tratamiento: string | null;
  observaciones: string | null;

  diagnosticos_hospitalarios: {
  id_diagnostico_hospitalario: string;
  descripcion: string;
  codigos: {
    cod_4: string;
    descripcion: string;
    es_odontologico: boolean;
  }[];
  codificado: boolean;
}[];

  diagnosticos_bucales: {
    id_diagnostico_bucal: string;
    descripcion: string;
    codigos: {
      cod_4: string;
      descripcion: string;
      es_odontologico: boolean;
    }[];
    codificado: boolean;
  }[];

  tratamientos: any[];

  imagenes: {
    id_imagen: string;
    id_paciente: string;
    id_atencion: string;
    fecha_atencion: string;
    id_diagnostico_bucal: string | null;
    diagnostico: string | null;
    nombre_archivo: string;
    url: string;
    activo: boolean;
  }[];

  paciente: {
    id_paciente: string;
    codigo: string;
    nombre: string;
    documento_identidad: string;
  };
}
export interface RespuestaAtenciones {
  items: AtencionListado[];
  total: number;
  page: number;
  page_size: number;
}

export interface NuevaAtencion {
  id_paciente: string;
  fecha_atencion: string;
  hora_atencion?: string | null;
  id_aseguradora?: number;
  ubicacion?: string;
  id_profesional?: number;
  profesional_texto?: string;
  plan_tratamiento?: string;
  observaciones?: string;
  ids_tratamientos?: number[];

  diagnosticos_hospitalarios: {
  descripcion: string;
  codigos: string[];
}[];
  diagnosticos_bucales: {
    descripcion: string;
    codigos: string[];
  }[];
}

export interface ActualizarAtencion {
  fecha_atencion?: string;
  hora_atencion?: string | null;
  id_aseguradora?: number | null;
  ubicacion?: string | null;
  id_profesional?: number | null;
  profesional_texto?: string;
  plan_tratamiento?: string | null;
  observaciones?: string | null;
  
}

export async function actualizarAtencion(
  idAtencion: string,
  datos: ActualizarAtencion
) {
  return apiRequest(
    `/atenciones/${idAtencion}`,
    {
      method: "PATCH",
      body: JSON.stringify(datos),
    }
  );
}
export interface FiltrosAtenciones {
  q?: string;
  cod_4?: string;
  id_paciente?: string;
  id_aseguradora?: number;
  fecha_desde?: string;
  fecha_hasta?: string;
  page?: number;
  page_size?: number;
}

// Listar y buscar atenciones
export function listarAtenciones(filtros: FiltrosAtenciones = {}) {
  const params = new URLSearchParams();

  Object.entries(filtros).forEach(([clave, valor]) => {
    if (valor !== undefined && valor !== null && valor !== "") {
      params.set(clave, String(valor));
    }
  });

  return apiRequest<RespuestaAtenciones>(
    `/atenciones?${params.toString()}`
  );
}

// Registrar una atención
export function crearAtencion(datos: NuevaAtencion) {
  return apiRequest<RespuestaCrearAtencion>("/atenciones", {
    method: "POST",
    body: JSON.stringify(datos)
  });
}

// Consultar detalle de una atención
export function obtenerAtencion(id: string) {
  return apiRequest<AtencionDetalle>(`/atenciones/${id}`);
}

export interface RespuestaCrearAtencion {
  id_atencion: string;
  codigo_atencion: string;
}
// Guardar diagnóstico hospitalario
export function guardarDiagnosticoHospitalario(
  idAtencion: string,
  datos: {
    descripcion_original: string;
    cod_4: string;
  }
) {
  return apiRequest<AtencionDetalle>(
    `/atenciones/${idAtencion}/diagnostico-hospitalario`,
    {
      method: "PUT",
      body: JSON.stringify(datos),
    }
  );
}

// Actualizar diagnóstico bucal
export function actualizarDiagnosticoBucal(
  idDiagnosticoBucal: string,
  datos: {
    descripcion?: string;
    codigos?: string[];
  }
) {
  return apiRequest<AtencionDetalle>(
    `/diagnosticos-bucales/${idDiagnosticoBucal}`,
    {
      method: "PATCH",
      body: JSON.stringify(datos),
    }
  );
}

// Agregar diagnóstico bucal
export function agregarDiagnosticoBucal(
  idAtencion: string,
  datos: {
    descripcion: string;
    codigos: string[];
  }
) {
  return apiRequest<AtencionDetalle>(
    `/atenciones/${idAtencion}/diagnosticos-bucales`,
    {
      method: "POST",
      body: JSON.stringify(datos),
    }
  );
}

// Inactivar diagnóstico bucal
export function inactivarDiagnosticoBucal(
  idDiagnosticoBucal: string
) {
  return apiRequest<void>(
    `/diagnosticos-bucales/${idDiagnosticoBucal}`,
    {
      method: "DELETE",
    }
  );
}
export function agregarDiagnosticoHospitalario(
  idAtencion: string,
  datos: {
    descripcion: string;
    codigos: string[];
  }
) {
  return apiRequest<AtencionDetalle>(
    `/atenciones/${idAtencion}/diagnosticos-hospitalarios`,
    {
      method: "POST",
      body: JSON.stringify(datos),
    }
  );
}
// Inactivar diagnóstico hospitalario
export function inactivarDiagnosticoHospitalario(
  idDiagnosticoHospitalario: string
) {
  return apiRequest<void>(
    `/diagnosticos-hospitalarios/${idDiagnosticoHospitalario}`,
    {
      method: "DELETE",
    }
  );
}
