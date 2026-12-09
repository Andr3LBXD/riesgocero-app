import { z } from 'zod';
import { AiDiagnosis, InspectionFormData } from './inspectionSchema';

declare const process: { env: Record<string, string | undefined> };

const OPENROUTER_MODEL = 'google/gemini-2.0-flash-001';

const openRouterDiagnosisSchema = z.object({
  riskSummary: z.string().min(1),
  immediateActions: z.array(z.string()).default([]),
  preventiveMeasures: z.array(z.string()).default([]),
});

export async function analyzeRiskWithOpenRouter(
  data: InspectionFormData
): Promise<AiDiagnosis> {
  const apiKey = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('Falta EXPO_PUBLIC_OPENROUTER_API_KEY en el archivo .env');
  }

  const prompt = [
    'Evalúa el reporte de riesgo doméstico y responde SOLO con JSON válido.',
    'Claves requeridas: riskSummary (string), immediateActions (string[]), preventiveMeasures (string[]).',
    `Área: ${data.area} | Tipo de riesgo: ${data.hazardType} | Severidad: ${data.severity}`,
    `Descripción: ${data.description}`,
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
  const parsed = openRouterDiagnosisSchema.safeParse(JSON.parse(rawContent));

  if (!parsed.success) {
    throw new Error('La respuesta de OpenRouter no cumplió el formato esperado');
  }

  return parsed.data;
}