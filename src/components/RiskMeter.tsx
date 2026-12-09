import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export type RiskLevel = 'BAJO' | 'MEDIO' | 'CRITICO';

interface RiskMeterProps {
  level: RiskLevel;
  score: number;
  title?: string;
}

const LEVEL_COLORS: Record<RiskLevel, string> = {
  BAJO: '#16a34a',
  MEDIO: '#d97706',
  CRITICO: '#dc2626',
};

export function RiskMeter({ level, score, title }: RiskMeterProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const color = LEVEL_COLORS[level];

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.badgeText} >Nivel: {level}</Text>
        <Text style={[styles.score, { color }]}>{clamped}/100</Text>
      </View>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${clamped}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#ffffff', borderRadius: 12, padding: 16, gap: 10, elevation: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badgeText: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  score: { fontSize: 20, fontWeight: '800' },
  title: { fontSize: 14, color: '#334155', fontWeight: '500' },
  track: { height: 10, backgroundColor: '#e2e8f0', borderRadius: 999, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 999 },
});