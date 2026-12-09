import { useState } from "react";
import {
  InspectionFormData,
  inspectionSchema,
} from "../utils/inspectionSchema";

const INITIAL_VALUES: InspectionFormData = {
  area: "",
  hazardType: "",
  description: "",
  severity: "media",
};

export function useInspectionForm(initialData: Partial<InspectionFormData> = {}) {
  const [values, setValues] = useState<InspectionFormData>({
    ...INITIAL_VALUES,
    ...initialData,
  });
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof InspectionFormData, string>>
  >({});

  const setField = <K extends keyof InspectionFormData>(
    field: K,
    value: InspectionFormData[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): InspectionFormData | null => {
    const result = inspectionSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: Partial<Record<keyof InspectionFormData, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof InspectionFormData | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return null;
    }

    setFieldErrors({});
    return result.data;
  };

  const resetForm = () => {
    setValues({ ...INITIAL_VALUES, ...initialData });
    setFieldErrors({});
  };

  return {
    values,
    fieldErrors,
    setField,
    validate,
    resetForm,
  };
}