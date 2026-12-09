import { useState } from 'react';
import { analyzeRiskWithGemini } from '../utils/geminiClient';
import { AiDiagnosis, InspectionFormData } from '../utils/inspectionSchema';

export function useRiskAnalysis() {
  const [diagnosis, setDiagnosis] = useState<AiDiagnosis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runAnalysis = async (data: InspectionFormData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeRiskWithGemini(data);
      setDiagnosis(result);
      return result;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al analizar el riesgo.';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const clearAnalysis = () => {
    setDiagnosis(null);
    setError(null);
  };

  return { diagnosis, loading, error, runAnalysis, clearAnalysis };
}