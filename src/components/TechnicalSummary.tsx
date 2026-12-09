import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface TechnicalSummaryProps {
  cause: string;
  summary: string;
  requiresSpecialist: boolean;
  specialist?: string;
}

export function TechnicalSummary({
  cause,
  summary,
  requiresSpecialist,
  specialist,
}: TechnicalSummaryProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Resumen técnico</Text>
      <Text style={styles.label}>Causa probable</Text>
      <Text style={styles.body}>{cause}</Text>
      <Text style={styles.label}>Diagnóstico</Text>
      <Text style={styles.body}>{summary}</Text>
      <View style={styles.footerBox}>
        <Text style={styles.footerText}>
          {requiresSpecialist
            ? `Se sugiere acudir a especialista${specialist ? `: ${specialist}` : '.'}`
            : 'Puede gestionarse con medidas preventivas iniciales.'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#ffffff', borderRadius: 12, padding: 16, gap: 8, elevation: 1 },
  heading: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  label: { fontSize: 12, fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginTop: 4 },
  body: { fontSize: 14, color: '#334155', lineHeight: 20 },
  footerBox: { marginTop: 6, backgroundColor: '#f8fafc', padding: 10, borderRadius: 8 },
  footerText: { fontSize: 13, fontWeight: '600', color: '#0f172a' },
});