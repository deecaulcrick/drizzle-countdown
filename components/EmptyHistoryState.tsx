import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function EmptyHistoryState() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Your past events show up here.</Text>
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

    title: {
        fontSize: 20,
        fontWeight: 800,
        color: '#1F2937',
        marginBottom: 8,
        fontFamily: "Zodiak-Black",
        lineHeight: 20,
        textAlign: 'center',
    },

});