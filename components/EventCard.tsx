import THEMES from '@/constants/Themes';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Event } from '../types/event';
import { CountdownDisplay } from './CountdownDisplay';

interface Props {
    event: Event;
}


export function EventCard({ event }: Props) {
    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        router.push(`/event/${event.id}`);
    };

    return (
        <Pressable onPress={handlePress} style={[   styles.container, { backgroundColor: `${THEMES[event.illustration || 0].color}20` }]}>

            <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8, height: 'auto' }}>
                <View>
                    <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <View style={{ height: 16, width: 16, backgroundColor: THEMES[event.illustration || 0].color, borderRadius: 8 }}></View>
                        <Text style={styles.title}>{event.title}</Text>
                    </View>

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

        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 16,
        marginVertical: 8,
        borderRadius: 16,
        paddingBottom: 12,
        padding: 16,
        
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