import { useState, type FormEvent } from "react";
import {
  inspectionSchema,
  type InspectionFormData,
} from "../utils/inspectionSchema";

interface InspectionFormProps {
  onSubmitValid: (data: InspectionFormData) => Promise<void> | void;
  isSubmitting?: boolean;
}

const INITIAL_STATE: InspectionFormData = {
  area: "",
  hazardType: "",
  description: "",
  severity: "media",
};

export function InspectionForm({
  onSubmitValid,
  isSubmitting = false,
}: InspectionFormProps) {
  const [formData, setFormData] = useState<InspectionFormData>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof InspectionFormData, string>>
  >({});

  const handleChange = <K extends keyof InspectionFormData>(
    field: K,
    value: InspectionFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = inspectionSchema.safeParse(formData);

    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof InspectionFormData, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof InspectionFormData | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    await onSubmitValid(parsed.data);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: "12px", maxWidth: 520 }}>
      <div>
        <label>Área / Zona</label>
        <input
          type="text"
          value={formData.area}
          onChange={(e) => handleChange("area", e.target.value)}
          placeholder="Ej. Bodega principal, Taller eléctrico"
        />
        {fieldErrors.area && <small style={{ color: "crimson" }}>{fieldErrors.area}</small>}
      </div>

      <div>
        <label>Tipo de peligro</label>
        <input
          type="text"
          value={formData.hazardType}
          onChange={(e) => handleChange("hazardType", e.target.value)}
          placeholder="Ej. Eléctrico, Caída a distinto nivel, Químico"
        />
        {fieldErrors.hazardType && (
          <small style={{ color: "crimson" }}>{fieldErrors.hazardType}</small>
        )}
      </div>

      <div>
        <label>Severidad</label>
        <select
          value={formData.severity}
          onChange={(e) =>
            handleChange("severity", e.target.value as InspectionFormData["severity"])
          }
        >
          <option value="baja">Baja</option>
          <option value="media">Media</option>
          <option value="alta">Alta</option>
          <option value="critica">Crítica</option>
        </select>
      </div>

      <div>
        <label>Descripción del hallazgo</label>
        <textarea
          rows={4}
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Describe qué observaste en la inspección..."
        />
        {fieldErrors.description && (
          <small style={{ color: "crimson" }}>{fieldErrors.description}</small>
        )}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Analizando..." : "Analizar riesgo"}
      </button>
    </form>
  );
}