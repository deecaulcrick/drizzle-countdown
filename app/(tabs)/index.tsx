import {
  upcomingEventsAtom,
} from '@/store/eventStore';

import * as Haptics from 'expo-haptics';
import { router, useFocusEffect } from 'expo-router';
import { useAtomValue } from 'jotai';
import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../../components/EmptyState';
import { EventCard } from '../../components/EventCard';
import { Event } from '../../types/event';
import { sortEventsByDate } from '../../utils/countdown';


export default function HomeScreen() {
  const [events, setEvents] = useState<Event[]>([]);
  const upcomingEvents = useAtomValue(upcomingEventsAtom);

  const loadEvents = async () => {
    setEvents(sortEventsByDate(upcomingEvents));
  };

  useFocusEffect(
    useCallback(() => {
      loadEvents();
    }, [])
  );

  const handleCreateEvent = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/create');
  };

  return (
    <>
      <View style={styles.container}>
        <SafeAreaView></SafeAreaView>
        <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontFamily: 'Zodiak-Black', fontSize: 16, margin: 16, }}>Events</Text>
          <Pressable onPress={handleCreateEvent} >
            <Text style={{ fontFamily: 'Zodiak-Black', fontSize: 16, margin: 16, borderRightWidth: 5, borderRightColor: '#50C6EE', paddingRight: 8 }}>Create</Text>
          </Pressable>
        </View>
      </View >
      <FlatList
        data={upcomingEvents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <EventCard event={item} />}
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={upcomingEvents.length === 0 ? styles.emptyList : styles.list}
        style={styles.flatList}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    backgroundColor: 'white'
  },
  flatList: {
    flex: 1, // Add this
    backgroundColor: 'white'
  },
  background: {
    flex: 1,
  },
  list: {
    paddingVertical: 16,
    backgroundColor: 'white',
    flex: 1
  },
  emptyList: {
    flexGrow: 1,
  },

});