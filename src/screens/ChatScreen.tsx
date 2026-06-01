import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TextInput, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Typography } from '../components/Typography';
import { colors, spacing, rounded } from '../theme';

export const ChatScreen = () => {
  const [messages, setMessages] = useState([
    { id: '1', text: 'Peace be upon you. How can I assist you with the Quran or Islamic teachings today?', sender: 'ai', time: '10:00 AM' }
  ]);
  const [inputText, setInputText] = useState('');

  const sendMessage = () => {
    if (!inputText.trim()) return;
    
    setMessages([...messages, { id: Date.now().toString(), text: inputText, sender: 'user', time: 'Now' }]);
    setInputText('');
    
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: 'That is a beautiful reflection. In Islamic tradition, patience (sabr) is highly rewarded...',
        sender: 'ai',
        time: 'Now'
      }]);
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn}><MaterialIcons name="arrow-back" size={24} color={colors.emeraldDeep} /></TouchableOpacity>
          <View style={styles.headerTitle}>
            <Typography variant="headlineMd" color={colors.emeraldDeep}>Spiritual Guide</Typography>
            <View style={styles.onlineIndicator}>
              <View style={styles.dot} />
              <Typography variant="labelCaps" color={colors.onSurfaceVariant} style={{fontSize: 10, textTransform: 'none'}}>Online</Typography>
            </View>
          </View>
          <TouchableOpacity style={styles.moreBtn}><MaterialIcons name="more-vert" size={24} color={colors.emeraldDeep} /></TouchableOpacity>
        </View>

        <ScrollView style={styles.messagesList} contentContainerStyle={styles.messagesContent}>
          <Typography variant="labelCaps" color={colors.outline} align="center" style={{marginBottom: spacing.sectionGap}}>Today</Typography>
          
          {messages.map(msg => (
            <View key={msg.id} style={[styles.messageRow, msg.sender === 'user' ? styles.userRow : styles.aiRow]}>
              {msg.sender === 'ai' && (
                <View style={styles.avatar}>
                  <MaterialIcons name="auto-awesome" size={16} color={colors.goldLeaf} />
                </View>
              )}
              
              <View style={[styles.messageBubble, msg.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
                <Typography variant="bodyMd" color={msg.sender === 'user' ? colors.parchmentWhite : colors.onSurface}>
                  {msg.text}
                </Typography>
                <Typography variant="labelCaps" color={msg.sender === 'user' ? 'rgba(255,255,255,0.7)' : colors.outline} style={styles.timeText}>
                  {msg.time}
                </Typography>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.attachBtn}>
            <MaterialIcons name="add-circle-outline" size={28} color={colors.outline} />
          </TouchableOpacity>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Ask for guidance..."
              placeholderTextColor={colors.outline}
              value={inputText}
              onChangeText={setInputText}
              multiline
            />
          </View>
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage} activeOpacity={0.7}>
            <MaterialIcons name="send" size={20} color={colors.parchmentWhite} style={{ marginLeft: 2 }} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.parchmentWhite,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    padding: spacing.gutter,
    borderBottomWidth: 1,
    borderBottomColor: colors.sandStone,
    alignItems: 'center',
    backgroundColor: colors.surface,
    justifyContent: 'space-between',
  },
  backBtn: { width: 40 },
  moreBtn: { width: 40, alignItems: 'flex-end' },
  headerTitle: {
    alignItems: 'center',
  },
  onlineIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00D26A',
    marginRight: 4,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: spacing.gutter,
    paddingBottom: 100, // accommodate navbar
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: spacing.gutter,
    alignItems: 'flex-end',
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  aiRow: {
    justifyContent: 'flex-start',
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.base,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: spacing.gutter,
    borderRadius: rounded.lg,
  },
  userBubble: {
    backgroundColor: colors.emeraldDeep,
    borderBottomRightRadius: 0,
  },
  aiBubble: {
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 0,
    borderWidth: 1,
    borderColor: colors.sandStone,
  },
  timeText: {
    fontSize: 10,
    marginTop: 4,
    textTransform: 'none',
    alignSelf: 'flex-end',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: spacing.gutter,
    paddingBottom: 100, // accommodate custom tab bar overlay
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.sandStone,
    alignItems: 'flex-end',
  },
  attachBtn: {
    padding: 4,
    marginRight: spacing.base,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: colors.surfaceVariant,
    borderRadius: rounded.xl,
    paddingHorizontal: spacing.gutter,
    paddingVertical: 10,
    minHeight: 48,
    maxHeight: 120,
    justifyContent: 'center',
  },
  input: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 16,
    color: colors.onSurface,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.emeraldDeep,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.base,
    shadowColor: colors.emeraldDeep,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
});
