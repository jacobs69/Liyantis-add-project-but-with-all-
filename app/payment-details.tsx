import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { ArrowLeft, Plus, X, ChevronDown } from 'lucide-react-native';
import { router } from 'expo-router';
import { useFonts, Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold } from '@expo-google-fonts/outfit';

export default function PaymentDetailsScreen() {
  let [fontsLoaded] = useFonts({ Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold });
  const [paymentForm, setPaymentForm] = useState({
    duringConstruction: '40%',
    onHandover: '60%',
    postHandover: '0',
  });

  const [installments, setInstallments] = useState([
    { id: 1, date: 'Nov 2025', percent: '5%', type: 'Down Payment' },
    { id: 2, date: 'Nov 2025', percent: '30%', type: 'During Construction' },
    { id: 3, date: 'Nov 2025', percent: '5%', type: 'During Construction' },
    { id: 4, date: 'Nov 2025', percent: '50%', type: 'On Handover' },
  ]);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#181A20" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitleText}>Payment Details</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressSegment, styles.progressFilled]} />
            <View style={[styles.progressSegment, styles.progressActive]} />
            <View style={[styles.progressSegment, styles.progressInactive]} />
            <View style={[styles.progressSegment, styles.progressInactive]} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>During Construction</Text>
          <TextInput 
            style={styles.input} 
            value={paymentForm.duringConstruction} 
            onChangeText={(t) => setPaymentForm({ ...paymentForm, duringConstruction: t })}
            placeholderTextColor="#666"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>On Handover</Text>
          <TextInput 
            style={styles.input} 
            value={paymentForm.onHandover} 
            onChangeText={(t) => setPaymentForm({ ...paymentForm, onHandover: t })}
            placeholderTextColor="#666"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Post Handover</Text>
          <TextInput 
            style={styles.input} 
            value={paymentForm.postHandover} 
            onChangeText={(t) => setPaymentForm({ ...paymentForm, postHandover: t })}
            placeholderTextColor="#666"
          />
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 20 }}>
          <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Outfit_700Bold' }}>Add Installments</Text>
          <TouchableOpacity style={styles.smallFab}>
            <Plus color="#000" size={16} />
          </TouchableOpacity>
        </View>

        <View style={styles.progressCard}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 10 }}>
            <View>
              <Text style={{ fontSize: 32, color: 'white', fontFamily: 'Outfit_700Bold' }}>100%</Text>
              <Text style={{ color: '#666', fontSize: 12 }}>Complete</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
              <Text style={{ fontSize: 24, color: 'white', fontFamily: 'Outfit_400Regular' }}>{installments.length}</Text>
              <Text style={{ color: '#666', fontSize: 12, marginLeft: 5 }}>Total Installments</Text>
            </View>
          </View>
          <View style={{ height: 10, justifyContent: 'center' }}>
            <View style={{ height: 2, backgroundColor: '#333', width: '100%', position: 'absolute' }} />
          </View>
        </View>

        <View style={{ gap: 15, marginTop: 20 }}>
          {installments.map(inst => (
            <View key={inst.id} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#1c1e29', padding: 12, borderRadius: 8 }}>
              <Text style={{ color: '#fff', width: 30, fontFamily: 'Outfit_600SemiBold' }}>{inst.id}</Text>
              <Text style={{ color: '#fff', width: 80, fontFamily: 'Outfit_400Regular' }}>{inst.date}</Text>
              <Text style={{ color: '#fff', width: 50, fontFamily: 'Outfit_600SemiBold' }}>{inst.percent}</Text>
              <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' }}>
                <Text style={{ color: '#ccc', fontSize: 12, fontFamily: 'Outfit_400Regular' }}>{inst.type}</Text>
                <ChevronDown color="#fff" size={14} style={{ marginLeft: 5 }} />
              </View>
              <X color="#888" size={16} style={{ marginLeft: 10 }} />
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.nextButton} onPress={() => router.push('/projections')}>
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
  smallFab: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#f3ff68', alignItems: 'center', justifyContent: 'center' },
  progressCard: { backgroundColor: '#1c1e29', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#2a2d3a' },
  nextButton: { backgroundColor: '#f3ff68', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 30 },
  primaryBtnText: { color: '#000', fontSize: 16, fontFamily: 'Outfit_700Bold' },
});
