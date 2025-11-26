import { CountdownTime, Event } from "@/types/event";

export function calculateCountdown(targetDate: string): CountdownTime {
    const now = new Date().getTime();
    const target = new Date(targetDate).getTime();
    const diff = target - now;

    

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (diff <= 0) {
        return { days: Math.abs(days), hours: Math.abs(hours % 24), minutes: 0, seconds: 0, expired: true };
    }

    return { days, hours: hours % 24, minutes: minutes % 60, seconds: seconds % 60, expired: false };
}

export function sortEventsByDate(events: Event[]): Event[] {
    return [...events].sort((a, b) =>
        new Date(a.date).getTime() - new Date(b.date).getTime());
}