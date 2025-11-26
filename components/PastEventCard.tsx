import THEMES from '@/constants/Themes';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Event } from '../types/event';
import { CountdownDisplay } from './CountdownDisplay';

interface Props {
    event: Event;
    onDelete: (eventId: string) => void;
}

export function PastEventCard({ event, onDelete }: Props) {



    return (
        <View style={styles.container}>

            <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8, height: 'auto' }}>
                <View>
                    <Text style={styles.title}>{event.title}</Text>
                    <Text style={styles.date}>
                        {new Date(event.date).toLocaleDateString('en-US', {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                        })}
                    </Text>
                </View>
                {event.note && <Text style={styles.note}>{event.note}</Text>}
            </View>

            <View style={styles.countdown}>
                <CountdownDisplay targetDate={event.date} size="small" color={THEMES[event.illustration || 0].color} />
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
   container: {
        marginHorizontal: 16,
        marginVertical: 8,
        borderBottomWidth: 0.5,
        borderBottomColor: '#D9D9D9',
        paddingBottom: 12,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    title: {
        fontSize: 20,
        fontWeight: 'bold',
        fontFamily: 'Zodiak-Black',
        marginBottom: 8,
    },
    date: {
        fontSize: 12,
        color: 'black',
        marginBottom: 4,
        fontFamily: 'Zodiak-Regular',
    },
    note: {
        fontSize: 12,
        color: 'black',
        marginBottom: 12,
        fontStyle: 'italic',
        fontFamily: 'Zodiak-Italic',
    },
    countdown: {
        marginTop: 8,
    },
});