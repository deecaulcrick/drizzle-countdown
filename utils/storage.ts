import AsyncStorage from '@react-native-async-storage/async-storage';
import { Event } from '../types/event';

const EVENTS_KEY = '@countdown_events';

export const StorageService = {
    async getEvents(): Promise<Event[]> {
        try {
            const data = await AsyncStorage.getItem(EVENTS_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error loading events from storage:', error);
            return [];
        }
    },

    async saveEvent(event: Event): Promise<void> {
        try {
            const events = await this.getEvents();
            events.push(event);
            await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(events));
        } catch (error) {
            console.error('Error saving event to storage:', error);
        }
    },

    // async updateEvent(eventId: string, updates: Partial<Event>): Promise<void> {
    //     try {
    //         const events = await this.getEvents();
    //         const index = events.findIndex(e => e.id === eventId);
    //         if (index !== -1) {
    //             events[index] = { ...events[index], ...updates };
    //             await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(events));
    //         }
    //     } catch (error) {
    //         console.error('Error updating event in storage:', error);
    //     }
    // },

    async updateEvent(id: string, updates: Partial<Event>): Promise<boolean> {
        try {
            const events = await this.getEvents();
            const index = events.findIndex(e => e.id === id);
            if (index !== -1) {
                events[index] = { ...events[index], ...updates };
                await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(events));
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error updating event:', error);
            return false;
        }
    },

    async deleteEvent(eventId: string): Promise<void> {
        try {
            const events = await this.getEvents();
            const filteredEvents = events.filter(e => e.id !== eventId);
            await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(filteredEvents));
        } catch (error) {
            console.error('Error deleting event from storage:', error);
        }
    }
}