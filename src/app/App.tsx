import { InspectionForm } from "../components/InspectionForm";
import { useRiskAnalysis } from "../hooks/useRiskAnalysis";
import type { InspectionFormData } from "../utils/inspectionSchema";

export function App() {
  const { diagnosis, loading, error, runAnalysis, clearAnalysis } = useRiskAnalysis();

  const handleInspectionSubmit = async (data: InspectionFormData) => {
    await runAnalysis(data);
  };

  const diagRecord = diagnosis as Record<string, unknown> | null;
  const riskValue =
    diagRecord?.riskLevel ??
    diagRecord?.nivelRiesgo ??
    diagRecord?.risk_level ??
    "Sin definir";
  const summaryValue =
    diagRecord?.summary ??
    diagRecord?.resumen ??
    "";

  return (
    <main style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h1>RiesgoCero — Inspección y Análisis</h1>

      <InspectionForm onSubmitValid={handleInspectionSubmit} isSubmitting={loading} />

      {error && (
        <p style={{ color: "crimson", marginTop: "16px" }}>
          Error: {error}
        </p>
      )}

      {diagnosis && (
        <section style={{ marginTop: "24px", border: "1px solid #ccc", padding: "16px" }}>
          <h2>Nivel de riesgo: {String(riskValue)}</h2>
          {summaryValue ? <p>{String(summaryValue)}</p> : null}

          <h3>Acciones inmediatas</h3>
          <ul>
            {diagnosis.immediateActions.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h3>Medidas preventivas</h3>
          <ul>
            {diagnosis.preventiveMeasures.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <button type="button" onClick={clearAnalysis}>
            Limpiar resultado
          </button>
        </section>
      )}
    </main>
  );
}

export default App;