import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SafetyChecklistProps {
  items: string[];
}

export function SafetyChecklist({ items }: SafetyChecklistProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Acciones inmediatas recomendadas</Text>
      {items.length === 0 ? (
        <Text style={styles.empty}>No hay pasos registrados aún.</Text>
      ) : (
        items.map((step, index) => (
          <View key={`${index}-${step.slice(0, 12)}`} style={styles.itemRow}>
            <Text style={styles.index}>{index + 1}.</Text>
            <Text style={styles.itemText}>{step}</Text>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#ffffff', borderRadius: 12, padding: 16, gap: 10, elevation: 1 },
  heading: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  empty: { fontSize: 13, color: '#64748b' },
  itemRow: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  index: { fontWeight: '700', color: '#0284c7', fontSize: 14 },
  itemText: { flex: 1, fontSize: 14, color: '#334155', lineHeight: 20 },
});