import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { Bell, ArrowRight, Heart, Home, FileText, Plus, Search } from 'lucide-react-native';
import { router } from 'expo-router';
import { useFonts, Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold } from '@expo-google-fonts/outfit';

export default function HomeScreen() {
  let [fontsLoaded] = useFonts({ Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold });
  const [homeTab, setHomeTab] = useState('all');
  const [likedProjects, setLikedProjects] = useState(['The Weave', 'Ellington Properties']);

  const projects = [
    { id: 1, name: 'The Weave', subtitle: 'At JVC by Al Ghurair' },
    { id: 2, name: 'Ellington Properties', subtitle: 'The Cove' },
    { id: 3, name: 'Dubai Islands', subtitle: 'Emaar, Ellington Properties' },
    { id: 4, name: 'Dubai Marina', subtitle: 'Nakheel Properties' },
    { id: 5, name: 'Palm Jumeirah', subtitle: 'Emaar' },
    { id: 6, name: 'Dubai Hills Estate', subtitle: 'Meraas' },
  ];

  const toggleLike = (projectName: string) => {
    if (likedProjects.includes(projectName)) {
      setLikedProjects(prev => prev.filter(p => p !== projectName));
    } else {
      setLikedProjects(prev => [...prev, projectName]);
    }
  };

  const displayedProjects = homeTab === 'recent' ? projects.filter(p => likedProjects.includes(p.name)) : projects;

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#181A20" />
      <View style={StyleSheet.absoluteFill}>
        <View style={{ flex: 1, backgroundColor: '#181A20' }} />
      </View>

      <View style={styles.homeHeader}>
        <View>
          <Text style={styles.greetingSmall}>Hello Arpit,</Text>
          <Text style={styles.greetingLarge}>Good Morning !</Text>
        </View>
        <Bell color="#fff" size={24} />
      </View>

      <View style={styles.tabsContainer}>
        <View style={styles.tabsWrapper}>
          <TouchableOpacity 
            style={[styles.tab, homeTab === 'recent' && styles.tabActive]} 
            onPress={() => setHomeTab('recent')}
          >
            <Text style={[styles.tabText, homeTab === 'recent' && styles.tabTextActive]}>Recent</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, homeTab === 'all' && styles.tabActive]} 
            onPress={() => setHomeTab('all')}
          >
            <Text style={[styles.tabText, homeTab === 'all' && styles.tabTextActive]}>All</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.listContent}>
        {displayedProjects.map((project) => (
          <TouchableOpacity 
            key={project.id} 
            style={styles.listItem} 
            onPress={() => router.push('/project-details')}
          >
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => toggleLike(project.name)}>
                <Heart 
                  size={16} 
                  color="#fff" 
                  fill={likedProjects.includes(project.name) ? '#fff' : 'transparent'} 
                  style={{ marginRight: 12 }} 
                />
              </TouchableOpacity>
              <View>
                <Text style={styles.projectName}>{project.name}</Text>
                <Text style={styles.projectSubtitle}>{project.subtitle}</Text>
              </View>
            </View>
            <ArrowRight color="#fff" size={20} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <View style={styles.navGrid}>
          <TouchableOpacity style={styles.navItem}>
            <Home color="#fff" size={24} strokeWidth={2.5} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/projects')}>
            <FileText color="#888" size={24} />
          </TouchableOpacity>
          <View style={[styles.navItem, { marginTop: -20 }]}>
            <TouchableOpacity onPress={() => router.push('/add-project')} style={styles.fab}>
              <Plus color="#000" size={24} strokeWidth={3} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/search')}>
            <Search color="#888" size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/profile')}>
            <View style={styles.profileIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#181A20' },
  homeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 20, paddingBottom: 10 },
  greetingSmall: { color: '#888', fontSize: 14, fontFamily: 'Outfit_400Regular' },
  greetingLarge: { color: '#fff', fontSize: 24, fontFamily: 'Outfit_700Bold', marginTop: 4 },
  tabsContainer: { paddingHorizontal: 24, marginVertical: 20 },
  tabsWrapper: { flexDirection: 'row', backgroundColor: '#1c1e29', borderRadius: 12, padding: 4 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  tabActive: { backgroundColor: '#f3ff68' },
  tabText: { color: '#888', fontFamily: 'Outfit_600SemiBold', fontSize: 14 },
  tabTextActive: { color: '#000' },
  listContent: { paddingHorizontal: 24, paddingBottom: 100 },
  listItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#1c1e29', padding: 16, borderRadius: 12, marginBottom: 12 },
  projectName: { color: '#fff', fontSize: 16, fontFamily: 'Outfit_600SemiBold' },
  projectSubtitle: { color: '#888', fontSize: 12, fontFamily: 'Outfit_400Regular', marginTop: 2 },
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#12141c', borderTopWidth: 1, borderTopColor: '#2a2d3a', paddingBottom: 10 },
  navGrid: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingTop: 10 },
  navItem: { alignItems: 'center', justifyContent: 'center' },
  fab: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#f3ff68', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 8 },
  profileIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#888' },
});
