// store/eventStore.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import { Event } from '../types/event';
import { calculateCountdown, sortEventsByDate } from '../utils/countdown';

// Custom storage implementation for React Native
const asyncStorageAdapter = {
    getItem: async (key: string): Promise<Event[]> => {
        const value = await AsyncStorage.getItem(key);
        return value ? JSON.parse(value) : [];
    },
    setItem: async (key: string, value: Event[]): Promise<void> => {
        await AsyncStorage.setItem(key, JSON.stringify(value));
    },
    removeItem: async (key: string): Promise<void> => {
        await AsyncStorage.removeItem(key);
    },
};

// Base atom - stores all events with AsyncStorage persistence
export const eventsAtom = atomWithStorage<Event[]>(
    'events',
    [],
    asyncStorageAdapter,
    { getOnInit: true }
);

// Derived atom - upcoming events (future dates)
export const upcomingEventsAtom = atom(async (get) => {
    const events = await get(eventsAtom);
    const now = new Date();
    return sortEventsByDate(
        events.filter((event) => calculateCountdown(event.date).expired === false)
    );
});

// Derived atom - past events (expired dates)
export const pastEventsAtom = atom(async (get) => {
    const events = await get(eventsAtom);
    const now = new Date();
    return sortEventsByDate(
        events.filter((event) => calculateCountdown(event.date).expired === true)
    ).reverse();
});

// Derived atom - total count
export const totalEventsCountAtom = atom(async (get) => {
    const events = await get(eventsAtom);
    return events.length;
});

// Derived atom - upcoming count
export const upcomingEventsCountAtom = atom(async (get) => {
    const upcomingEvents = await get(upcomingEventsAtom);
    return upcomingEvents.length;
});

// Derived atom - past count
export const pastEventsCountAtom = atom(async (get) => {
    const pastEvents = await get(pastEventsAtom);
    return pastEvents.length;
});

// Write-only atom - add new event
export const addEventAtom = atom(
    null,
    async (get, set, newEvent: Omit<Event, 'id'>) => {
        const events = await get(eventsAtom);
        const event: Event = {
            ...newEvent,
            id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        };
        set(eventsAtom, [...events, event]);
    }
);

// Write-only atom - update event
export const updateEventAtom = atom(
    null,
    async (get, set, updatedEvent: Event) => {
        const events = await get(eventsAtom);
        set(
            eventsAtom,
            events.map((event) => (event.id === updatedEvent.id ? updatedEvent : event))
        );
    }
);

// Write-only atom - delete event
export const deleteEventAtom = atom(
    null,
    async (get, set, eventId: string) => {
        const events = await get(eventsAtom);
        set(
            eventsAtom,
            events.filter((event) => event.id !== eventId)
        );
    }
);

// Write-only atom - clear all events
export const clearAllEventsAtom = atom(
    null,
    (get, set) => {
        set(eventsAtom, []);
    }
);