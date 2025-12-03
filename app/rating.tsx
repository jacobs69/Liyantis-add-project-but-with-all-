import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { router } from 'expo-router';
import { useFonts, Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold } from '@expo-google-fonts/outfit';

const RATING_CATEGORIES = [
  "Capital appreciation", "Payment plan", "Service charges", "Proximity", "Connectivity",
  "Government infrastructure", "Record", "Stability", "Reputation", "Quality",
  "Amenities", "Rental demand", "Resale"
];

const RatingSlider = ({ value, onChange }: { value: number; onChange: (v: number) => void }) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flex: 1, paddingHorizontal: 10, height: 30 }}>
      <View style={{ position: 'absolute', left: 10, right: 10, height: 2, backgroundColor: '#333', top: '50%' }} />
      {[1, 2, 3, 4, 5].map((step) => (
        <TouchableOpacity
          key={step}
          onPress={() => onChange(step)}
          activeOpacity={0.8}
          style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center', zIndex: 10 }}
        >
          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: step <= value ? '#f3ff68' : '#666' }} />
          {value === step && (
            <View style={{ position: 'absolute', width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#f3ff68', backgroundColor: '#12141c' }} />
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default function RatingScreen() {
  let [fontsLoaded] = useFonts({ Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold });
  const [ratings, setRatings] = useState<Record<string, number>>(
    RATING_CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat]: 3 }), {})
  );

  const handleRatingChange = (category: string, value: number) => {
    setRatings(prev => ({ ...prev, [category]: value }));
  };

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#181A20" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitleText}>Rating Card</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressSegment, styles.progressFilled]} />
            <View style={[styles.progressSegment, styles.progressFilled]} />
            <View style={[styles.progressSegment, styles.progressFilled]} />
            <View style={[styles.progressSegment, styles.progressActive]} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={{ color: '#666', fontSize: 12, marginBottom: 20, fontFamily: 'Outfit_400Regular' }}>
          Rate the project based on key investment factors.
        </Text>
        <View style={{ gap: 20 }}>
          {RATING_CATEGORIES.map(cat => (
            <View key={cat}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
                <Text style={{ color: '#888', fontFamily: 'Outfit_400Regular' }}>{cat}</Text>
                <Text style={{ color: 'white', fontFamily: 'Outfit_700Bold' }}>{ratings[cat]}</Text>
              </View>
              <RatingSlider value={ratings[cat]} onChange={(v) => handleRatingChange(cat, v)} />
            </View>
          ))}
        </View>
        <TouchableOpacity style={styles.nextButton} onPress={() => router.push('/(tabs)')}>
          <Text style={styles.primaryBtnText}>Complete</Text>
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
  nextButton: { backgroundColor: '#f3ff68', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 30 },
  primaryBtnText: { color: '#000', fontSize: 16, fontFamily: 'Outfit_700Bold' },
});
