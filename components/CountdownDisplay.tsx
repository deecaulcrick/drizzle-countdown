import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CountdownTime } from '../types/event';
import { calculateCountdown } from '../utils/countdown';

interface Props {
    targetDate: string;
    size?: 'small' | 'large';
    color: string
}

export function CountdownDisplay({ targetDate, size = 'large', color }: Props) {
    const [countdown, setCountdown] = useState<CountdownTime>(
        calculateCountdown(targetDate)
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setCountdown(calculateCountdown(targetDate));
        }, 1000);

        return () => clearInterval(interval);
    }, [targetDate]);

    if (countdown.expired) {
        return (
            <View style={styles.container}>
                <View style={styles.grid}>
                    <Text style={[styles.value, { color: '#8C8C8C' }]}>{countdown.days}</Text>
                    <Text style={styles.label}>days ago</Text>
                </View>
            </View>
        );
    }

    const isSmall = size === 'small';

    return (
        <View style={styles.container}>
            {countdown.days &&
                <View style={styles.grid}>
                    <Text style={[styles.value, { color }]}>{countdown.days}d</Text>
                    <Text style={styles.label}> to go</Text>
                </View> }
            {!countdown.days &&
                <View style={styles.grid}>
                    <Text style={[styles.value, { color }]}>{countdown.hours}h</Text>
                    <Text style={styles.label}> to go</Text>
                </View> }
                
        </View>
    );
}



const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    grid: {
        flexDirection: 'column',
        justifyContent: 'flex-end',
    },
    timeBlock: {
        alignItems: 'center',
    },
    value: {
        fontSize: 48,
        fontWeight: 'bold',
        textAlign: 'right',
        fontFamily: 'Zodiak-Black',
    },

    label: {
        fontSize: 12,
        marginTop: 4,
        fontFamily: 'Zodiak-Regular',
        textAlign: 'right',
    },
    valueSmall: {
        fontSize: 24,
    },
    labelSmall: {
        fontSize: 10,
    },

    expired: {
        fontSize: 18,
        color: '#9CA3AF',
        textAlign: 'center',
    },
});