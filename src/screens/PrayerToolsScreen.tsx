import React from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Typography } from '../components/Typography';
import { colors, spacing, rounded } from '../theme';

export const PrayerToolsScreen = () => {
  const prayers = [
    { name: 'Fajr', time: '04:30 AM', active: false },
    { name: 'Dhuhr', time: '12:45 PM', active: false },
    { name: 'Asr', time: '04:15 PM', active: true },
    { name: 'Maghrib', time: '07:20 PM', active: false },
    { name: 'Isha', time: '08:45 PM', active: false },
  ];

  const tools = [
    { id: '1', title: 'Qibla Finder', icon: 'explore', desc: 'Find the direction of the Kaaba' },
    { id: '2', title: 'Dua Collection', icon: 'menu-book', desc: 'Supplications for daily life' },
    { id: '3', title: 'Tasbih', icon: 'radio-button-checked', desc: 'Digital dhikr counter' },
    { id: '4', title: 'Islamic Calendar', icon: 'calendar-today', desc: 'Hijri dates and events' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Typography variant="headlineMd" color={colors.emeraldDeep}>Tools</Typography>
      </View>
      
      <ScrollView contentContainerStyle={styles.container}>
        {/* Prayer Times Section */}
        <View style={styles.section}>
          <View style={styles.locationHeader}>
            <MaterialIcons name="location-on" size={20} color={colors.goldLeaf} />
            <Typography variant="bodyLg" color={colors.onSurface} style={styles.locationText}>
              New York, USA
            </Typography>
          </View>
          <Typography variant="bodyMd" color={colors.onSurfaceVariant} align="center" style={styles.dateText}>
            Mon, 1 Jun 2026 • 15 Dhu al-Hijjah 1447
          </Typography>

          <View style={styles.prayerList}>
            {prayers.map(prayer => (
              <View 
                key={prayer.name} 
                style={[styles.prayerCard, prayer.active && styles.activePrayerCard]}
              >
                <Typography 
                  variant="headlineMd" 
                  color={prayer.active ? colors.parchmentWhite : colors.midnightGreen}
                >
                  {prayer.name}
                </Typography>
                <Typography 
                  variant="headlineMd" 
                  color={prayer.active ? colors.goldLeaf : colors.onSurface}
                >
                  {prayer.time}
                </Typography>
              </View>
            ))}
          </View>
        </View>

        {/* Tools Grid Section */}
        <View style={styles.section}>
          <Typography variant="headlineMd" color={colors.midnightGreen} style={styles.sectionTitle}>
            Discover Tools
          </Typography>
          <View style={styles.toolsGrid}>
            {tools.map(tool => (
              <TouchableOpacity key={tool.id} style={styles.toolWidget} activeOpacity={0.8}>
                <View style={styles.toolIconContainer}>
                  <MaterialIcons name={tool.icon as any} size={28} color={colors.emeraldDeep} />
                </View>
                <Typography variant="bodyMd" color={colors.midnightGreen} style={{ fontWeight: '600', marginBottom: 4 }}>
                  {tool.title}
                </Typography>
                <Typography variant="labelCaps" color={colors.onSurfaceVariant} style={{ textTransform: 'none' }}>
                  {tool.desc}
                </Typography>
              </TouchableOpacity>
            ))}
          </View>
        </View>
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
  container: {
    padding: spacing.marginMobile,
    paddingBottom: 100, // padding for bottom tabs
  },
  section: {
    marginBottom: spacing.sectionGap,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.base,
  },
  locationText: {
    marginLeft: spacing.base,
    fontWeight: '600',
  },
  dateText: {
    marginBottom: spacing.gutter * 1.5,
  },
  prayerList: {
    backgroundColor: colors.surface,
    borderRadius: rounded.lg,
    borderWidth: 1,
    borderColor: colors.sandStone,
    overflow: 'hidden',
  },
  prayerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.gutter,
    borderBottomWidth: 1,
    borderBottomColor: colors.sandStone,
  },
  activePrayerCard: {
    backgroundColor: colors.emeraldDeep,
  },
  sectionTitle: {
    marginBottom: spacing.gutter,
  },
  toolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  toolWidget: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: rounded.default,
    padding: spacing.gutter,
    marginBottom: spacing.gutter,
    borderWidth: 1,
    borderColor: colors.sandStone,
    alignItems: 'flex-start',
    shadowColor: colors.goldLeaf,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  toolIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.gutter,
  },
});
