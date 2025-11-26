import { deleteEventAtom, pastEventsAtom } from '@/store/eventStore';
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams } from 'expo-router';
import { useAtomValue, useSetAtom } from 'jotai';
import React, { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyHistoryState } from '../../components/EmptyHistoryState';
import { PastEventCard } from '../../components/PastEventCard';
import { Event } from '../../types/event';
import { NotificationService } from '../../utils/notifications';

export default function HistoryScreen() {

    const [events, setEvents] = useState<Event[]>([]);

    const { id } = useLocalSearchParams<{ id: string }>();
    const [event, setEvent] = useState<Event | null>(null);
    const pastEvents = useAtomValue(pastEventsAtom);
    const deleteEvent = useSetAtom(deleteEventAtom);



    // const loadEvents = async () => {
    //     const loaded = await StorageService.getEvents();

    //     setEvents(sortEventsByDate(pastEvents));
    // };

    // useFocusEffect(
    //     useCallback(() => {
    //         loadEvents();
    //     }, [])
    // );

    const handleDelete = () => {
        Alert.alert('Delete Event', 'Are you sure you want to delete this event?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    if (event?.notificationId) {
                        await NotificationService.cancelNotification(event.notificationId);
                    }
                    deleteEvent(id);
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

                },
            },
        ]);
    };



    return (
        <>
            <View style={styles.container}>
                <SafeAreaView></SafeAreaView>
                <View >
                    <Text style={{ fontFamily: 'Zodiak-Black', fontSize: 16, margin: 16, }}>History</Text>
                </View>
            </View>


            <FlatList
                data={pastEvents}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <PastEventCard event={item} onDelete={handleDelete} />}
                ListEmptyComponent={<EmptyHistoryState />}
                contentContainerStyle={events.length === 0 ? styles.emptyList : styles.list}
                style={styles.flatList}
            />

        </>

    )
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
        flex: 1
    },
    emptyList: {
        flexGrow: 1,
    },

});