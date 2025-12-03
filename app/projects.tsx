import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, StatusBar } from 'react-native';
import { useFonts, Outfit_700Bold } from '@expo-google-fonts/outfit';

export default function ProjectsScreen() {
  let [fontsLoaded] = useFonts({ Outfit_700Bold });
  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#181A20" />
      <View style={styles.content}>
        <Text style={styles.title}>Projects</Text>
        <Text style={styles.subtitle}>Coming Soon</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#181A20' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { color: '#fff', fontSize: 32, fontFamily: 'Outfit_700Bold' },
  subtitle: { color: '#888', fontSize: 16, marginTop: 8 },
});
