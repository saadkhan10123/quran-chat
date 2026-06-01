import React from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Typography } from '../components/Typography';
import { colors, spacing, rounded } from '../theme';

export const LibraryScreen = () => {
  const surahs = [
    { id: '1', name: 'Al-Fatihah', english: 'The Opening', type: 'Meccan', ayahs: 7 },
    { id: '2', name: 'Al-Baqarah', english: 'The Cow', type: 'Medinan', ayahs: 286 },
    { id: '3', name: 'Al Imran', english: 'Family of Imran', type: 'Medinan', ayahs: 200 },
    { id: '4', name: 'An-Nisa', english: 'The Women', type: 'Medinan', ayahs: 176 },
    { id: '5', name: 'Al-Ma\'idah', english: 'The Table Spread', type: 'Medinan', ayahs: 120 },
    { id: '36', name: 'Ya-Sin', english: 'Ya Sin', type: 'Meccan', ayahs: 83 },
    { id: '55', name: 'Ar-Rahman', english: 'The Beneficent', type: 'Medinan', ayahs: 78 },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Typography variant="headlineMd" color={colors.emeraldDeep}>Quranic Library</Typography>
      </View>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={24} color={colors.outline} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Search Surahs, Ayahs..."
            placeholderTextColor={colors.outline}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {surahs.map(surah => (
          <TouchableOpacity key={surah.id} style={styles.surahCard} activeOpacity={0.7}>
            <View style={styles.surahNumber}>
              <Typography variant="labelCaps" color={colors.emeraldDeep}>{surah.id}</Typography>
            </View>
            <View style={styles.surahDetails}>
              <View style={styles.surahHeader}>
                <Typography variant="headlineMd" color={colors.midnightGreen}>{surah.name}</Typography>
                <Typography variant="quranicText" color={colors.goldLeaf} style={{fontSize: 18}}>{surah.name}</Typography>
              </View>
              <Typography variant="bodyMd" color={colors.onSurfaceVariant}>
                {surah.english} • {surah.type} • {surah.ayahs} Ayahs
              </Typography>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.parchmentWhite,
  },
  header: {
    padding: spacing.gutter,
    borderBottomWidth: 1,
    borderBottomColor: colors.sandStone,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  searchContainer: {
    padding: spacing.gutter,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.sandStone,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceVariant,
    borderRadius: rounded.default,
    paddingHorizontal: spacing.gutter,
    paddingVertical: spacing.base,
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.base,
    fontFamily: 'Manrope_400Regular',
    fontSize: 16,
    color: colors.onSurface,
  },
  container: {
    padding: spacing.gutter,
    paddingBottom: 100,
  },
  surahCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.gutter,
    borderRadius: rounded.md,
    marginBottom: spacing.base,
    borderWidth: 1,
    borderColor: colors.sandStone,
  },
  surahNumber: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.gutter,
    transform: [{ rotate: '45deg' }], // Islamic diamond shape
  },
  surahDetails: {
    flex: 1,
  },
  surahHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  }
});
