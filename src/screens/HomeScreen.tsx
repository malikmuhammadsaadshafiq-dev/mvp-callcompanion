import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Colors } from '../constants/colors';
import { NeonCard } from '../components/NeonCard';
import { GlitchText } from '../components/GlitchText';
import { getCalls, getNotes } from '../utils/storage';
import { Call, PrepNote } from '../types';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [recentCalls, setRecentCalls] = useState<Call[]>([]);
  const [recentNotes, setRecentNotes] = useState<PrepNote[]>([]);
  const [stats, setStats] = useState({ totalCalls: 0, totalMinutes: 0 });

  const loadData = async () => {
    try {
      const [calls, notes] = await Promise.all([getCalls(), getNotes()]);
      setRecentCalls(calls.slice(0, 3));
      setRecentNotes(notes.slice(0, 2));
      const totalMinutes = calls.reduce((acc, call) => acc + call.duration, 0) / 60;
      setStats({ totalCalls: calls.length, totalMinutes: Math.round(totalMinutes) });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return `${mins}m`;
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={Colors.accent} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.accent} />}
    >
      <View style={styles.header}>
        <GlitchText text="CallCompanion" style={styles.title} />
        <Text style={styles.subtitle}>AI-Powered Call Assistant</Text>
      </View>

      <Animated.View entering={FadeInUp.delay(100)}>
        <NeonCard style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.totalCalls}</Text>
              <Text style={styles.statLabel}>Total Calls</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.totalMinutes}</Text>
              <Text style={styles.statLabel}>Minutes</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>AI</Text>
              <Text style={styles.statLabel}>Assisted</Text>
            </View>
          </View>
        </NeonCard>
      </Animated.View>

      <TouchableOpacity
        style={styles.fabContainer}
        onPress={() => navigation.navigate('Call' as never)}
      >
        <LinearGradient
          colors={[Colors.accent, Colors.accentPink]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.fab}
        >
          <Ionicons name="call" size={32} color="#000" />
          <Text style={styles.fabText}>New Call</Text>
        </LinearGradient>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Calls</Text>
        {recentCalls.length === 0 ? (
          <NeonCard style={styles.emptyCard}>
            <Text style={styles.emptyText}>No calls yet. Start your first AI-assisted call!</Text>
          </NeonCard>
        ) : (
          recentCalls.map((call, index) => (
            <Animated.View key={call.id} entering={FadeInUp.delay(200 + index * 100)}>
              <NeonCard style={styles.callCard} onPress={() => {}}>
                <View style={styles.callHeader}>
                  <Text style={styles.callTitle} numberOfLines={1}>{call.title}</Text>
                  <Text style={styles.callDuration}>{formatDuration(call.duration)}</Text>
                </View>
                <Text style={styles.callSummary} numberOfLines={2}>{call.summary}</Text>
                <View style={styles.callFooter}>
                  <Text style={styles.callDate}>
                    {new Date(call.date).toLocaleDateString()}
                  </Text>
                  <View style={styles.suggestionCount}>
                    <Ionicons name="bulb" size={12} color={Colors.accent} />
                    <Text style={styles.suggestionText}>{call.suggestions.length} tips</Text>
                  </View>
                </View>
              </NeonCard>
            </Animated.View>
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Prep Notes</Text>
        {recentNotes.map((note, index) => (
          <Animated.View key={note.id} entering={FadeInUp.delay(400 + index * 100)}>
            <NeonCard style={styles.noteCard}>
              <Text style={styles.noteTitle}>{note.title}</Text>
              <View style={styles.tagsContainer}>
                {note.tags.map(tag => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </NeonCard>
          </Animated.View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
    marginTop: 60,
  },
  title: {
    fontSize: 28,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'JetBrainsMono_400Regular',
    color: Colors.textMuted,
    fontSize: 14,
  },
  statsCard: {
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontFamily: 'JetBrainsMono_700Bold',
    color: Colors.accent,
    fontSize: 24,
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: 'JetBrainsMono_400Regular',
    color: Colors.textMuted,
    fontSize: 12,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.cardBorder,
  },
  fabContainer: {
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(6, 182, 212, 0.5)',
  },
  fab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  fabText: {
    fontFamily: 'JetBrainsMono_700Bold',
    color: '#000',
    fontSize: 18,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'JetBrainsMono_700Bold',
    color: Colors.text,
    fontSize: 18,
    marginBottom: 12,
  },
  emptyCard: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: 'JetBrainsMono_400Regular',
    color: Colors.textMuted,
    textAlign: 'center',
  },
  callCard: {
    marginBottom: 12,
  },
  callHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  callTitle: {
    fontFamily: 'JetBrainsMono_700Bold',
    color: Colors.text,
    fontSize: 16,
    flex: 1,
    marginRight: 8,
  },
  callDuration: {
    fontFamily: 'JetBrainsMono_400Regular',
    color: Colors.accent,
    fontSize: 14,
  },
  callSummary: {
    fontFamily: 'JetBrainsMono_400Regular',
    color: Colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  callFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  callDate: {
    fontFamily: 'JetBrainsMono_400Regular',
    color: Colors.textMuted,
    fontSize: 12,
  },
  suggestionCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  suggestionText: {
    fontFamily: 'JetBrainsMono_400Regular',
    color: Colors.accent,
    fontSize: 12,
  },
  noteCard: {
    marginBottom: 12,
  },
  noteTitle: {
    fontFamily: 'JetBrainsMono_700Bold',
    color: Colors.text,
    fontSize: 14,
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: 'rgba(6, 182, 212, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  tagText: {
    fontFamily: 'JetBrainsMono_400Regular',
    color: Colors.accent,
    fontSize: 10,
  },
});