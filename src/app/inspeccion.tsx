import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PhotoPickerCard } from '../components/PhotoPickerCard';

export default function InspectionScreen() {
  const router = useRouter();
  const [zona, setZona] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAnalyze = () => {
    if (!zona.trim() || !descripcion.trim()) {
      setErrorMsg('Completa al menos la zona y una breve descripción.');
      return;
    }
    setErrorMsg(null);
    router.push({
      pathname: '/resultado',
      params: {
        zona: zona.trim(),
        categoria: categoria.trim() || 'General',
        descripcion: descripcion.trim(),
      },
    });
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Zona o espacio</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Cocina, tablero eléctrico, escalera"
        value={zona}
        onChangeText={setZona}
      />

      <Text style={styles.label}>Categoría</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Eléctrico, gas, humedad, caídas"
        value={categoria}
        onChangeText={setCategoria}
      />

      <Text style={styles.label}>Descripción del hallazgo</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Describe qué observas y desde cuándo ocurre..."
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
      />

      <PhotoPickerCard photoUri={photoUri} onSelectPhoto={setPhotoUri} />

      {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}

      <Pressable style={styles.submitBtn} onPress={handleAnalyze}>
        <Text style={styles.submitText}>Analizar riesgo</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16, gap: 12, paddingBottom: 32 },
  label: { fontSize: 14, fontWeight: '600', color: '#1e293b' },
  input: { backgroundColor: '#ffffff', borderRadius: 10, padding: 12, fontSize: 14, borderWidth: 1, borderColor: '#cbd5e1' },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  error: { color: '#dc2626', fontWeight: '600', fontSize: 13 },
  submitBtn: { backgroundColor: '#0284c7', paddingVertical: 15, borderRadius: 12, alignItems: 'center', marginTop: 6 },
  submitText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});