import * as Notifications from 'expo-notifications';
import { calculateCountdown } from './countdown';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

export const NotificationService = {
    async requestPermissions(): Promise<boolean> {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }

        return finalStatus === 'granted';
    },

    async scheduleEventNotification(title: string, date: string): Promise<string | null> {
        const hasPermission = await this.requestPermissions();
        if (!hasPermission) return null;

        try {
            // const triggerInput = { date: new Date(date) } as Notifications.NotificationTriggerInput;
            const countdownDate = calculateCountdown(date);
            const today = new Date();
            const eventDate = new Date(date);


            if (eventDate.getDate() === today.getDate() &&
                eventDate.getMonth() === today.getMonth() &&
                eventDate.getFullYear() === today.getFullYear()) {

                const id = await Notifications.scheduleNotificationAsync({
                    content: {
                        title: 'Countdown ended!',
                        body: `${title} is today!`,
                        sound: true
                    },
                    trigger: {
                        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
                        seconds: 1,
                    },
                });
                return id;
            } else {
                eventDate.setMinutes(0);
                eventDate.setSeconds(0);

                const id = await Notifications.scheduleNotificationAsync({
                    content: {
                        title: 'Countdown ended!',
                        body: `${title} is today!`,
                        sound: true
                    },
                    trigger: {
                        type: Notifications.SchedulableTriggerInputTypes.DATE,
                        date: eventDate,
                    },
                });
                return id;
            }

        } catch (error) {
            console.error('Error scheduling notification:', error);
            return null;
        }

    },

    async cancelNotification(notificationId: string): Promise<void> {
        try {
            await Notifications.cancelScheduledNotificationAsync(notificationId);
        } catch (error) {
            console.error('Error cancelling notification:', error);
        }
    }

}