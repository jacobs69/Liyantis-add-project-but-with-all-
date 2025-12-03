import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, StatusBar, ScrollView, Modal, FlatList } from 'react-native';
import { ArrowLeft, ChevronDown, X } from 'lucide-react-native';
import { router } from 'expo-router';
import { useFonts, Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold } from '@expo-google-fonts/outfit';

const CURRENCIES = ['AED', 'USD', 'EUR', 'GBP', 'INR', 'PKR', 'CAD', 'AUD'];
const PROPERTY_TYPES = ['Apartment', 'Villa', 'Townhouse', 'Penthouse', 'Duplex', 'Plot'];
const DEVELOPERS = ['Al Ghurair', 'Emaar Properties', 'Damac Properties', 'Nakheel', 'Meraas'];

export default function AddProjectScreen() {
  let [fontsLoaded] = useFonts({ Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold });
  const [projectForm, setProjectForm] = useState({
    name: 'The Weave',
    developer: 'Al Ghurair',
    location: 'AL Jumeriah Village Circle',
    type: 'Apartment',
    bedrooms: '1',
    status: 'Off-Plan',
    currency: 'AED',
    price: '1,225,600.00',
  });

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<'currency' | 'type' | 'developer' | null>(null);

  const handleOpenModal = (type: 'currency' | 'type' | 'developer') => {
    setModalType(type);
    setModalVisible(true);
  };

  const handleSelectOption = (value: string) => {
    if (modalType === 'currency') setProjectForm({ ...projectForm, currency: value });
    if (modalType === 'type') setProjectForm({ ...projectForm, type: value });
    if (modalType === 'developer') setProjectForm({ ...projectForm, developer: value });
    setModalVisible(false);
  };

  const getModalItems = () => {
    if (modalType === 'currency') return CURRENCIES;
    if (modalType === 'type') return PROPERTY_TYPES;
    if (modalType === 'developer') return DEVELOPERS;
    return [];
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
          <Text style={styles.headerTitleText}>Add Project</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressSegment, styles.progressFilled]} />
            <View style={[styles.progressSegment, styles.progressInactive]} />
            <View style={[styles.progressSegment, styles.progressInactive]} />
            <View style={[styles.progressSegment, styles.progressInactive]} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Project Name</Text>
          <TextInput 
            style={styles.input} 
            value={projectForm.name} 
            onChangeText={(t) => setProjectForm({ ...projectForm, name: t })} 
            placeholderTextColor="#666"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Developer</Text>
          <TouchableOpacity style={styles.dropdown} onPress={() => handleOpenModal('developer')}>
            <Text style={styles.dropdownText}>{projectForm.developer}</Text>
            <ChevronDown color="#fff" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Location</Text>
          <TextInput 
            style={styles.input} 
            value={projectForm.location} 
            onChangeText={(t) => setProjectForm({ ...projectForm, location: t })} 
            placeholderTextColor="#666"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Property Type</Text>
          <TouchableOpacity style={styles.dropdown} onPress={() => handleOpenModal('type')}>
            <Text style={styles.dropdownText}>{projectForm.type}</Text>
            <ChevronDown color="#fff" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Currency</Text>
          <TouchableOpacity style={styles.dropdown} onPress={() => handleOpenModal('currency')}>
            <Text style={styles.dropdownText}>{projectForm.currency}</Text>
            <ChevronDown color="#fff" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Price</Text>
          <TextInput 
            style={styles.input} 
            value={projectForm.price} 
            onChangeText={(t) => setProjectForm({ ...projectForm, price: t })} 
            keyboardType="numeric"
            placeholderTextColor="#666"
          />
        </View>

        <TouchableOpacity style={styles.nextButton} onPress={() => router.push('/payment-details')}>
          <Text style={styles.primaryBtnText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modal */}
      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select {modalType}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeButton}>
                <X color="#fff" size={20} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={getModalItems()}
              keyExtractor={(item) => item}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.modalItem} onPress={() => handleSelectOption(item)}>
                  <Text style={styles.modalItemText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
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
  dropdown: { backgroundColor: '#1c1e29', borderRadius: 12, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#2a2d3a' },
  dropdownText: { color: '#fff', fontSize: 16, fontFamily: 'Outfit_400Regular' },
  nextButton: { backgroundColor: '#f3ff68', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 20 },
  primaryBtnText: { color: '#000', fontSize: 16, fontFamily: 'Outfit_700Bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#1c1e29', borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '70%', paddingBottom: 20 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: '#333' },
  modalTitle: { color: '#fff', fontSize: 18, fontFamily: 'Outfit_700Bold' },
  closeButton: { padding: 4 },
  modalItem: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#2a2d3a' },
  modalItemText: { color: '#fff', fontSize: 16, fontFamily: 'Outfit_400Regular' },
});
