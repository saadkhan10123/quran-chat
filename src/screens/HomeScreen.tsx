import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Typography } from '../components/Typography';
import { ArchedCard } from '../components/ArchedCard';
import { colors, spacing, rounded } from '../theme';

export const HomeScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topNav}>
        <TouchableOpacity><MaterialIcons name="menu" size={28} color={colors.emeraldDeep} /></TouchableOpacity>
        <Typography variant="headlineMd" color={colors.emeraldDeep} style={{ fontWeight: '600' }}>
          Quran Chat
        </Typography>
        <TouchableOpacity><MaterialIcons name="account-circle" size={28} color={colors.emeraldDeep} /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.badge}>
            <MaterialIcons name="auto-awesome" size={16} color={colors.onSurface} style={{ marginRight: 4 }} />
            <Typography variant="labelCaps" color={colors.onSurface}>Spiritual AI Assistant</Typography>
          </View>
          
          <Typography variant="headlineLgMobile" color={colors.midnightGreen} align="center" style={styles.heroTitle}>
            Quran Chat: <Typography variant="headlineLgMobile" color={colors.goldLeaf}>Grow Your Faith Daily</Typography>
          </Typography>
          
          <Typography variant="bodyLg" color={colors.onSurfaceVariant} align="center" style={styles.heroDesc}>
            The #1 AI Spiritual Companion for the Global Muslim Ummah. Reflect deeper on the Divine Word.
          </Typography>

          <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.8} onPress={() => navigation.navigate('Chat')}>
            <Typography variant="bodyLg" color={colors.parchmentWhite} style={{ fontWeight: 'bold' }}>Start Your Journey</Typography>
            <MaterialIcons name="east" size={20} color={colors.parchmentWhite} style={{ marginLeft: 8 }} />
          </TouchableOpacity>
        </View>

        {/* Features Section */}
        <View style={styles.featuresSection}>
          <View style={styles.sectionHeader}>
            <Typography variant="headlineMd" color={colors.midnightGreen}>Elevate Your Understanding</Typography>
            <View style={styles.divider} />
          </View>

          <ArchedCard style={styles.featureCard}>
            <View style={[styles.iconCircle, { backgroundColor: colors.surfaceVariant }]}>
              <MaterialIcons name="menu-book" size={32} color={colors.emeraldDeep} />
            </View>
            <Typography variant="headlineMd" color={colors.emeraldDeep} style={{ marginBottom: 8 }}>Ayah Finder</Typography>
            <Typography variant="bodyMd" color={colors.onSurfaceVariant} align="center" style={{ marginBottom: 16 }}>
              Ask any life question and find immediate guidance through the wisdom of the Holy Quran.
            </Typography>
            <TouchableOpacity style={styles.linkBtn}>
              <Typography variant="labelCaps" color={colors.goldLeaf}>EXPLORE FEATURE</Typography>
              <MaterialIcons name="arrow-forward" size={16} color={colors.goldLeaf} style={{ marginLeft: 4 }} />
            </TouchableOpacity>
          </ArchedCard>
          
          <ArchedCard style={styles.featureCard}>
            <View style={[styles.iconCircle, { backgroundColor: colors.sandStone }]}>
              <MaterialIcons name="history-edu" size={32} color={colors.secondary} />
            </View>
            <Typography variant="headlineMd" color={colors.emeraldDeep} style={{ marginBottom: 8 }}>Prophetic Stories</Typography>
            <Typography variant="bodyMd" color={colors.onSurfaceVariant} align="center" style={{ marginBottom: 16 }}>
              Experience the lives of the Prophets through immersive AI-narrated storytelling and historical context.
            </Typography>
            <TouchableOpacity style={styles.linkBtn}>
              <Typography variant="labelCaps" color={colors.goldLeaf}>READ STORIES</Typography>
              <MaterialIcons name="arrow-forward" size={16} color={colors.goldLeaf} style={{ marginLeft: 4 }} />
            </TouchableOpacity>
          </ArchedCard>
        </View>

        {/* Verse of the Day */}
        <View style={styles.verseBox}>
          <MaterialIcons name="format-quote" size={64} color="rgba(255,255,255,0.1)" style={styles.quoteIcon} />
          <Typography variant="labelCaps" color={colors.parchmentWhite} style={{ marginBottom: 16, opacity: 0.8 }}>
            VERSE OF THE DAY
          </Typography>
          <Typography variant="quranicText" color={colors.parchmentWhite} align="center" style={{ fontStyle: 'italic', marginBottom: 16 }}>
            "So truly where there is hardship, there is also ease."
          </Typography>
          <Typography variant="bodyMd" color={colors.sandStone}>
            — Surah Ash-Sharh (94:5)
          </Typography>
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
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.marginMobile,
    height: 60,
    backgroundColor: colors.surface,
  },
  container: {
    paddingBottom: 100, // For the custom tab bar
  },
  heroSection: {
    alignItems: 'center',
    padding: spacing.marginDesktop,
    paddingTop: spacing.sectionGap,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceVariant,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: rounded.full,
    borderWidth: 1,
    borderColor: 'rgba(180, 83, 9, 0.2)',
    marginBottom: spacing.gutter * 1.5,
  },
  heroTitle: {
    marginBottom: spacing.gutter,
  },
  heroDesc: {
    marginBottom: spacing.sectionGap,
    paddingHorizontal: spacing.gutter,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.emeraldDeep,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: rounded.default,
    shadowColor: colors.emeraldDeep,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  featuresSection: {
    paddingHorizontal: spacing.marginMobile,
    marginBottom: spacing.sectionGap,
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: spacing.marginDesktop,
  },
  divider: {
    width: 48,
    height: 4,
    backgroundColor: colors.goldLeaf,
    borderRadius: 2,
    marginTop: spacing.base,
  },
  featureCard: {
    alignItems: 'center',
    padding: spacing.marginDesktop,
    marginBottom: spacing.gutter * 1.5,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.gutter * 1.5,
  },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verseBox: {
    backgroundColor: colors.emeraldDeep,
    marginHorizontal: spacing.marginMobile,
    borderRadius: rounded.xl,
    padding: spacing.marginDesktop,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  quoteIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  }
});
