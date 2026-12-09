import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.tag}>Prevención y seguridad</Text>
        <Text style={styles.title}>RiesgoCero</Text>
        <Text style={styles.subtitle}>
          Evalúa condiciones de riesgo en tu entorno y obtén acciones inmediatas claras.
        </Text>
      </View>

      <Link href="/inspeccion" asChild>
        <Pressable style={styles.primaryBtn}>
          <Text style={styles.primaryText}>Iniciar inspección</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9', padding: 20, justifyContent: 'center', gap: 20 },
  heroCard: { backgroundColor: '#ffffff', borderRadius: 16, padding: 22, gap: 10, elevation: 2 },
  tag: { fontSize: 12, fontWeight: '700', color: '#0284c7', textTransform: 'uppercase' },
  title: { fontSize: 28, fontWeight: '800', color: '#0f172a' },
  subtitle: { fontSize: 15, color: '#475569', lineHeight: 22 },
  primaryBtn: { backgroundColor: '#0f172a', paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  primaryText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});