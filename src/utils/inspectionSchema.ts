import { z } from "zod";

export const inspectionSchema = z.object({
  area: z.string().min(1, "El área es obligatoria"),
  hazardType: z.string().min(1, "El tipo de riesgo es obligatorio"),
  description: z.string().min(5, "Describe lo observado"),
  severity: z.enum(["baja", "media", "alta", "critica"]),
});

export type InspectionFormValues = z.infer<typeof inspectionSchema>;
export type InspectionFormData = InspectionFormValues;

export interface AiDiagnosis {
  riskSummary: string;
  immediateActions: string[];
  preventiveMeasures: string[];
}