import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function EmptyState() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>No Countdowns Yet.</Text>
            <Text style={styles.title}>Start Creating.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
        backgroundColor: 'white',

    },
    emoji: {
        fontSize: 64,
        marginBottom: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: 800,
        color: '#1F2937',
        marginBottom: 8,
        fontFamily: "Zodiak-Black",
        lineHeight: 20,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
    },
});