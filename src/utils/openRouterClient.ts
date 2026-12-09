import {
  AiDiagnosis,
  aiDiagnosisSchema,
  InspectionFormData,
} from './inspectionSchema';

const OPENROUTER_MODEL = 'google/gemini-2.0-flash-001';

export async function analyzeRiskWithOpenRouter(
  data: InspectionFormData
): Promise<AiDiagnosis> {
  const apiKey = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('Falta EXPO_PUBLIC_OPENROUTER_API_KEY en el archivo .env');
  }

  const prompt = [
    'Evalúa el reporte de riesgo doméstico y responde SOLO con JSON válido.',
    'Claves requeridas: nivelRiesgo ("BAJO" | "MEDIO" | "CRITICO"),',
    'puntajeRiesgo (0-100), titulo, causaProbable,',
    'accionesInmediatas (2 a 4 pasos), requiereProfesional (boolean),',
    'especialistaSugerido, resumenTecnico.',
    `Zona: ${data.zona} | Categoría: ${data.categoria} | Antigüedad: ${data.antiguedad}`,
    `Señales: ${data.senales.join(', ')}`,
    `Descripción: ${data.descripcion}`,
  ].join('\n');

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!res.ok) {
    throw new Error(`Error de OpenRouter (${res.status})`);
  }

  const json = await res.json();
  const rawContent = json?.choices?.[0]?.message?.content;
  const parsed = aiDiagnosisSchema.safeParse(JSON.parse(rawContent));

  if (!parsed.success) {
    throw new Error('La respuesta de OpenRouter no cumplió el formato esperado');
  }

  return parsed.data;
}