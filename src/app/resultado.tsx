import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { RiskLevel, RiskMeter } from '../components/RiskMeter';
import { SafetyChecklist } from '../components/SafetyChecklist';
import { TechnicalSummary } from '../components/TechnicalSummary';

interface ResultState {
  level: RiskLevel;
  score: number;
  title: string;
  cause: string;
  summary: string;
  actions: string[];
  requiresSpecialist: boolean;
}

export default function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ zona?: string; categoria?: string; descripcion?: string }>();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<ResultState | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setResult({
        level: 'MEDIO',
        score: 55,
        title: `Revisión en ${params.zona || 'área inspeccionada'}`,
        cause: `Posible incidencia en ${params.categoria || 'la zona reportada'} según lo descrito.`,
        summary: params.descripcion || 'Se recomienda verificar las condiciones del entorno y actuar con precaución.',
        actions: [
          'Delimita o evita el uso temporal de la zona afectada.',
          'Verifica cortes de energía, agua o ventilación si aplica.',
          'Documenta el estado y solicita revisión técnica si persiste.',
        ],
        requiresSpecialist: true,
      });
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [params.categoria, params.descripcion, params.zona]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {loading || !result ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#0284c7" />
          <Text style={styles.loadingText}>Evaluando condiciones de riesgo...</Text>
        </View>
      ) : (
        <>
          <RiskMeter level={result.level} score={result.score} title={result.title} />
          <SafetyChecklist items={result.actions} />
          <TechnicalSummary
            cause={result.cause}
            summary={result.summary}
            requiresSpecialist={result.requiresSpecialist}
            specialist="Técnico de seguridad / mantenimiento"
          />
          <Pressable style={styles.backBtn} onPress={() => router.replace('/inspeccion')}>
            <Text style={styles.backText}>Nueva inspección</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  loadingBox: { paddingVertical: 60, alignItems: 'center', gap: 12 },
  loadingText: { fontSize: 14, color: '#475569' },
  backBtn: { backgroundColor: '#0f172a', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  backText: { color: '#ffffff', fontWeight: '700', fontSize: 15 },
});