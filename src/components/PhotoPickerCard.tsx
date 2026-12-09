import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

interface PhotoPickerCardProps {
  photoUri?: string | null;
  onSelectPhoto: (uri: string | null) => void;
}

export function PhotoPickerCard({ photoUri, onSelectPhoto }: PhotoPickerCardProps) {
  const handlePickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });

    if (!result.canceled && result.assets[0]?.uri) {
      onSelectPhoto(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Evidencia fotográfica (opcional)</Text>
      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.preview} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Sin foto seleccionada</Text>
        </View>
      )}
      <View style={styles.row}>
        <Pressable style={styles.button} onPress={handlePickImage}>
          <Text style={styles.buttonText}>{photoUri ? 'Cambiar foto' : 'Elegir foto'}</Text>
        </Pressable>
        {photoUri && (
          <Pressable style={styles.clearBtn} onPress={() => onSelectPhoto(null)}>
            <Text style={styles.clearText}>Quitar</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#ffffff', borderRadius: 12, padding: 14, gap: 10, elevation: 1 },
  label: { fontSize: 14, fontWeight: '600', color: '#1e293b' },
  preview: { width: '100%', height: 150, borderRadius: 8, backgroundColor: '#e2e8f0' },
  placeholder: { height: 96, borderRadius: 8, backgroundColor: '#f1f5f9', alignItems: 'center', justifyContent: 'center' },
  placeholderText: { color: '#64748b', fontSize: 13 },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  button: { backgroundColor: '#0f172a', paddingVertical: 9, paddingHorizontal: 14, borderRadius: 8 },
  buttonText: { color: '#ffffff', fontWeight: '600', fontSize: 13 },
  clearBtn: { paddingVertical: 9, paddingHorizontal: 10 },
  clearText: { color: '#dc2626', fontWeight: '600', fontSize: 13 },
});