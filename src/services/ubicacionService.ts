
import { apiRequest } from "./api";

export interface Departamento {
  codigo: string;
  nombre: string;
}

export interface Municipio {
  codigo: string;
  nombre: string;
  codigo_departamento: string;
  departamento: string;
}

export function listarDepartamentos() {
  return apiRequest<Departamento[]>("/departamentos");
}

export function listarMunicipiosDepartamento(
  codigoDepartamento: string
) {
  return apiRequest<Municipio[]>(
    `/departamentos/${encodeURIComponent(codigoDepartamento)}/municipios`
  );
}
