import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { router } from 'expo-router';
import { useFonts, Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold } from '@expo-google-fonts/outfit';

export default function ProjectionsScreen() {
  let [fontsLoaded] = useFonts({ Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold });
  const [projectionsForm, setProjectionsForm] = useState({
    yoyBefore: '8%',
    yoyPost: '7%',
    rentalYield: '10%',
    conservative: '-50%',
    optimistic: '+25%',
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#181A20" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitleText}>Projections</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressSegment, styles.progressFilled]} />
            <View style={[styles.progressSegment, styles.progressFilled]} />
            <View style={[styles.progressSegment, styles.progressActive]} />
            <View style={[styles.progressSegment, styles.progressInactive]} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>YoY Growth (Before Handover)</Text>
          <TextInput 
            style={styles.input} 
            value={projectionsForm.yoyBefore} 
            onChangeText={(t) => setProjectionsForm({ ...projectionsForm, yoyBefore: t })}
            placeholderTextColor="#666"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>YoY Growth (Post Handover)</Text>
          <TextInput 
            style={styles.input} 
            value={projectionsForm.yoyPost} 
            onChangeText={(t) => setProjectionsForm({ ...projectionsForm, yoyPost: t })}
            placeholderTextColor="#666"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Rental Yield</Text>
          <TextInput 
            style={styles.input} 
            value={projectionsForm.rentalYield} 
            onChangeText={(t) => setProjectionsForm({ ...projectionsForm, rentalYield: t })}
            placeholderTextColor="#666"
          />
        </View>

        <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Outfit_700Bold', marginTop: 20, marginBottom: 10 }}>
          Exit Strategies
        </Text>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Conservative</Text>
            <View style={[styles.input, { alignItems: 'center', justifyContent: 'center' }]}>
              <Text style={{ color: 'white', fontSize: 32, fontFamily: 'Outfit_700Bold' }}>
                {projectionsForm.conservative}
              </Text>
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Optimistic</Text>
            <View style={[styles.input, { alignItems: 'center', justifyContent: 'center' }]}>
              <Text style={{ color: 'white', fontSize: 32, fontFamily: 'Outfit_700Bold' }}>
                {projectionsForm.optimistic}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.nextButton} onPress={() => router.push('/rating')}>
          <Text style={styles.primaryBtnText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#181A20' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 10, height: 60 },
  backButton: { padding: 8 },
  headerTitleContainer: { flex: 1, marginLeft: 16 },
  headerTitleText: { color: '#fff', fontSize: 18, fontFamily: 'Outfit_700Bold' },
  progressBar: { flexDirection: 'row', gap: 4, marginTop: 8 },
  progressSegment: { flex: 1, height: 3, borderRadius: 2 },
  progressFilled: { backgroundColor: '#f3ff68' },
  progressActive: { backgroundColor: '#f3ff68' },
  progressInactive: { backgroundColor: '#333' },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },
  inputContainer: { marginBottom: 20 },
  label: { color: '#888', fontSize: 12, fontFamily: 'Outfit_600SemiBold', marginBottom: 8, letterSpacing: 1 },
  input: { backgroundColor: '#1c1e29', borderRadius: 12, padding: 16, color: '#fff', fontSize: 16, fontFamily: 'Outfit_400Regular', borderWidth: 1, borderColor: '#2a2d3a' },
  nextButton: { backgroundColor: '#f3ff68', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 30 },
  primaryBtnText: { color: '#000', fontSize: 16, fontFamily: 'Outfit_700Bold' },
});
