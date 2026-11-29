
import { useEffect, useState } from "react";
import {
  listarDepartamentos,
  listarMunicipiosDepartamento,
  type Departamento,
  type Municipio
} from "../services/ubicacionService";

interface Props {
  codigoDepartamento: string;
  codigoMunicipio: string;
  onDepartamentoChange: (codigo: string) => void;
  onMunicipioChange: (municipio: Municipio | null) => void;
  className?: string;
}

export default function UbicacionPacienteFields({
  codigoDepartamento,
  codigoMunicipio,
  onDepartamentoChange,
  onMunicipioChange,
  className = "select-field"
}: Props) {
  const [departamentos, setDepartamentos] = useState<Departamento[]>([]);
  const [municipios, setMunicipios] = useState<Municipio[]>([]);
  const [cargandoDepartamentos, setCargandoDepartamentos] = useState(false);
  const [cargandoMunicipios, setCargandoMunicipios] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarDepartamentos = async () => {
      try {
        setCargandoDepartamentos(true);
        const data = await listarDepartamentos();
        setDepartamentos(data);
      } catch {
        setError("No fue posible cargar los departamentos.");
      } finally {
        setCargandoDepartamentos(false);
      }
    };

    cargarDepartamentos();
  }, []);

  useEffect(() => {
    if (!codigoDepartamento) {
      setMunicipios([]);
      return;
    }

    const cargarMunicipios = async () => {
      try {
        setCargandoMunicipios(true);
        setError("");

        const data = await listarMunicipiosDepartamento(
          codigoDepartamento
        );

        setMunicipios(data);
      } catch {
        setMunicipios([]);
        setError("No fue posible cargar los municipios.");
      } finally {
        setCargandoMunicipios(false);
      }
    };

    cargarMunicipios();
  }, [codigoDepartamento]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div>
        <label
          style={{
            display: "block",
            fontSize: 13,
            fontWeight: 500,
            color: "#374151",
            marginBottom: 6
          }}
        >
          Departamento
        </label>

        <select
          className={className}
          value={codigoDepartamento}
          disabled={cargandoDepartamentos}
          onChange={e => onDepartamentoChange(e.target.value)}
        >
          <option value="">
            {cargandoDepartamentos
              ? "Cargando departamentos..."
              : "Seleccione un departamento"}
          </option>

          {departamentos.map(departamento => (
            <option
              key={departamento.codigo}
              value={departamento.codigo}
            >
              {departamento.nombre}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          style={{
            display: "block",
            fontSize: 13,
            fontWeight: 500,
            color: "#374151",
            marginBottom: 6
          }}
        >
          Municipio
        </label>

        <select
          className={className}
          value={codigoMunicipio}
          disabled={!codigoDepartamento || cargandoMunicipios}
          onChange={e => {
            const municipio =
              municipios.find(m => m.codigo === e.target.value) || null;

            onMunicipioChange(municipio);
          }}
        >
          <option value="">
            {!codigoDepartamento
              ? "Primero seleccione un departamento"
              : cargandoMunicipios
                ? "Cargando municipios..."
                : "Seleccione un municipio"}
          </option>

          {municipios.map(municipio => (
            <option key={municipio.codigo} value={municipio.codigo}>
              {municipio.nombre}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p style={{ color: "#dc2626", fontSize: 12, margin: 0 }}>
          {error}
        </p>
      )}
    </div>
  );
}
