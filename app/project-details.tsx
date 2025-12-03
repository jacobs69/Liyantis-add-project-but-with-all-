import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { ArrowLeft, MoreHorizontal, Maximize2 } from 'lucide-react-native';
import { router } from 'expo-router';
import { useFonts, Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold } from '@expo-google-fonts/outfit';

const STRATEGIES = [
  {
    id: 'stp',
    title: 'STP — Flipping',
    desc: 'The project will generate an estimated ROE of ~25.46% based on invested capital.',
    cards: [
      { label: 'Moderate', val: '25.46%', sub: 'AED 137.24k', color: '#f3ff68' },
      { label: 'Conservative', val: '7.87%', sub: 'AED 42.42k', color: '#ffffe0' },
      { label: 'Optimistic', val: '34.46%', sub: 'AED 185.75k', color: '#a3cc00' },
    ]
  },
  {
    id: 'mtp',
    title: 'MTP — Holding',
    desc: 'The project will generate consistent rental yield with an estimated ROE of ~32% over 3 years.',
    cards: [
      { label: 'Moderate', val: '32.12%', sub: 'AED 150.00k', color: '#f3ff68' },
      { label: 'Conservative', val: '12.50%', sub: 'AED 60.00k', color: '#ffffe0' },
      { label: 'Optimistic', val: '45.00%', sub: 'AED 210.00k', color: '#a3cc00' },
    ]
  },
];

export default function ProjectDetailsScreen() {
  let [fontsLoaded] = useFonts({ Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold });
  const [timelineIndex, setTimelineIndex] = useState(2);

  const timelineData = [
    { pct: 10, val: '122,500' }, { pct: 15, val: '183,750' }, { pct: 20, val: '245,000' },
    { pct: 25, val: '306,250' }, { pct: 30, val: '367,500' }, { pct: 35, val: '428,750' },
    { pct: 40, val: '490,000' }, { pct: 45, val: '551,250' }, { pct: 50, val: '612,500' },
  ];

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#181A20" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <TouchableOpacity style={{ position: 'absolute', right: 20 }}>
          <MoreHorizontal color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <Text style={{ color: 'white', fontFamily: 'Outfit_700Bold', fontSize: 24, textAlign: 'center', marginTop: 10 }}>
          The Weave, JVC
        </Text>
        <Text style={{ color: '#888', fontFamily: 'Outfit_400Regular', fontSize: 14, textAlign: 'center', marginBottom: 20 }}>
          Al Ghurair
        </Text>

        {/* Stats Grid */}
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 8 }}>
          <View style={[styles.box, { width: 80, height: 80, alignItems: 'center', justifyContent: 'center' }]}>
            <Text style={{ color: 'white', fontSize: 24, fontFamily: 'Outfit_700Bold' }}>7.5</Text>
          </View>
          <View style={[styles.box, { width: 80, height: 80, alignItems: 'center', justifyContent: 'center' }]}>
            <Text style={{ color: 'white', fontSize: 24, fontFamily: 'Outfit_700Bold' }}>1</Text>
            <Text style={{ color: '#888', fontSize: 10 }}>BR</Text>
          </View>
          <View style={[styles.box, { flex: 1, height: 80, justifyContent: 'center', paddingLeft: 15 }]}>
            <Text style={{ color: '#888', fontSize: 10, fontFamily: 'Outfit_700Bold' }}>OFF PLAN</Text>
            <Text style={{ color: 'white', fontSize: 28, fontFamily: 'Outfit_700Bold' }}>1.225</Text>
          </View>
        </View>

        {/* Timeline Card */}
        <View style={[styles.box, { backgroundColor: '#1c1e29', borderRadius: 16, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: '#fff' }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: 'white', fontFamily: 'Outfit_700Bold' }}>40/60</Text>
            <Maximize2 color='white' size={16} />
          </View>
          <View style={{ alignItems: 'center', marginVertical: 10 }}>
            <Text style={{ color: 'white', fontSize: 56, fontFamily: 'Outfit_700Bold' }}>
              {timelineData[timelineIndex].pct}%
            </Text>
            <Text style={{ color: '#ccc' }}>AED {timelineData[timelineIndex].val}</Text>
          </View>

          {/* Interactive Dots */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 30, position: 'relative' }}>
            <View style={{ position: 'absolute', left: 0, right: 0, height: 2, backgroundColor: '#444', top: '50%' }} />
            {timelineData.map((_, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setTimelineIndex(i)}
                style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: '#f3ff68', zIndex: 10, alignItems: 'center', justifyContent: 'center' }}
              >
                {i === timelineIndex && <View style={{ width: 8, height: 8, backgroundColor: '#ff0000', borderRadius: 4 }} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Strategies */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
          {STRATEGIES.map(strat => (
            <View key={strat.id} style={{ width: 320, backgroundColor: '#1c1e29', padding: 16, borderRadius: 16, marginRight: 12 }}>
              <Text style={{ color: 'white', fontFamily: 'Outfit_700Bold', fontSize: 16, marginBottom: 4 }}>{strat.title}</Text>
              <Text style={{ color: '#888', fontSize: 12, marginBottom: 12, fontFamily: 'Outfit_400Regular' }}>{strat.desc}</Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {strat.cards.map((c, i) => (
                  <View key={i} style={{ flex: 1, backgroundColor: c.color, padding: 8, borderRadius: 8 }}>
                    <Text style={{ fontSize: 10, fontFamily: 'Outfit_700Bold', color: '#000' }}>{c.label}</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Outfit_700Bold', color: '#000' }}>{c.val}</Text>
                    <Text style={{ fontSize: 10, fontFamily: 'Outfit_400Regular', color: '#000' }}>{c.sub}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#181A20' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 10, height: 60 },
  backButton: { padding: 8 },
  box: { backgroundColor: '#1c1e29', borderRadius: 12, borderWidth: 1, borderColor: '#2a2d3a' },
});
