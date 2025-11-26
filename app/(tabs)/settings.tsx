import {
    pastEventsCountAtom,
    totalEventsCountAtom,
    upcomingEventsCountAtom
} from '@/store/eventStore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { useAtomValue } from 'jotai';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NotificationService } from '../../utils/notifications';
import { StorageService } from '../../utils/storage';

const SETTINGS_KEY = '@countdown_settings';

interface Settings {
    notificationsEnabled: boolean;
    darkMode: boolean;
    hapticFeedback: boolean;
    soundEnabled: boolean;
    weekStartsOnMonday: boolean;
    defaultView: string;
}

export default function SettingsScreen() {
    const [settings, setSettings] = useState<Settings>({
        notificationsEnabled: true,
        darkMode: false,
        hapticFeedback: true,
        soundEnabled: true,
        weekStartsOnMonday: false,
        defaultView: 'list',
    });

    const totalCount = useAtomValue(totalEventsCountAtom);
    const upcomingCount = useAtomValue(upcomingEventsCountAtom);
    const pastCount = useAtomValue(pastEventsCountAtom);

    useEffect(() => {
        loadSettings();
    }, []);



    const loadSettings = async () => {
        try {
            const stored = await AsyncStorage.getItem(SETTINGS_KEY);
            if (stored) {
                setSettings(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Error loading settings:', error);
        }
    };

    const updateSetting = async (key: keyof Settings, value: any) => {
        const newSettings = { ...settings, [key]: value };
        setSettings(newSettings);
        await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));

        if (settings.hapticFeedback) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
    };

    const handleClearAllData = () => {
        Alert.alert(
            'Clear All Data',
            'This will delete all your events and settings. This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete All',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            const events = await StorageService.getEvents();
                            for (const event of events) {
                                if (event.notificationId) {
                                    await NotificationService.cancelNotification(event.notificationId);
                                }
                            }
                            await AsyncStorage.clear();
                            setSettings({
                                notificationsEnabled: true,
                                darkMode: false,
                                hapticFeedback: true,
                                soundEnabled: true,
                                weekStartsOnMonday: false,
                                defaultView: 'list',
                            });
                            Alert.alert('Success', 'All data has been cleared');
                        } catch (error) {
                            Alert.alert('Error', 'Failed to clear data');
                        }
                    },
                },
            ]
        );
    };

    const handleExportData = async () => {
        try {
            const events = await StorageService.getEvents();
            const exportData = {
                events,
                settings,
                exportDate: new Date().toISOString(),
            };
            // In production, you'd implement proper export functionality
            Alert.alert('Export', `Found ${events.length} events to export`);
        } catch (error) {
            Alert.alert('Error', 'Failed to export data');
        }
    };

    const SettingSection = ({ title }: { title: string }) => (
        <Text style={styles.sectionTitle}>{title}</Text>
    );

    const SettingRow = ({
        icon,
        label,
        value,
        onPress,
        showSwitch = false,
        switchValue = false,
        onSwitchChange,
    }: {
        icon: string;
        label: string;
        value?: string;
        onPress?: () => void;
        showSwitch?: boolean;
        switchValue?: boolean;
        onSwitchChange?: (value: boolean) => void;
    }) => (
        <Pressable
            style={styles.settingRow}
            onPress={onPress}
            disabled={showSwitch}
        >
            <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>{icon}</Text>
                <Text style={styles.settingLabel}>{label}</Text>
            </View>
            {showSwitch ? (
                <Switch
                    value={switchValue}
                    onValueChange={onSwitchChange}
                    trackColor={{ false: '#f1f1f1', true: '#D8F9F2' }}
                    thumbColor={switchValue ? '#FFA4EB' : '#000'}
                />
            ) : (
                <View style={styles.settingRight}>
                    {value && <Text style={styles.settingValue}>{value}</Text>}
                    <Text style={styles.settingChevron}>›</Text>
                </View>
            )}
        </Pressable>
    );

    return (
        <ScrollView style={styles.container}>
            <SafeAreaView></SafeAreaView>
            <Text style={{ fontFamily: 'Zodiak-Black', fontSize: 16, margin: 16, }}>Settings</Text>

            {/* Statistics */}
            <SettingSection title="Statistics" />
            <View style={styles.statsSection}>
                <View style={styles.statsGrid}>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>{totalCount}</Text>
                        <Text style={styles.statLabel}>Total Events</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>{upcomingCount}</Text>
                        <Text style={styles.statLabel}>Upcoming</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>{pastCount}</Text>
                        <Text style={styles.statLabel}>Completed</Text>
                    </View>
                </View>
            </View>

            {/* Notifications */}
            <SettingSection title="Notifications" />
            <View style={styles.settingGroup}>
                <SettingRow
                    icon="🔔"
                    label="Push Notifications"
                    showSwitch
                    switchValue={settings.notificationsEnabled}
                    onSwitchChange={(value) => updateSetting('notificationsEnabled', value)}
                />
                <SettingRow
                    icon="🔊"
                    label="Sound"
                    showSwitch
                    switchValue={settings.soundEnabled}
                    onSwitchChange={(value) => updateSetting('soundEnabled', value)}
                />
            </View>

            {/* Appearance */}
            <SettingSection title="Appearance" />
            <View style={styles.settingGroup}>
                <SettingRow
                    icon="🌙"
                    label="Dark Mode"
                    showSwitch
                    switchValue={settings.darkMode}
                    onSwitchChange={(value) => updateSetting('darkMode', value)}
                />
                <SettingRow
                    icon="📱"
                    label="Haptic Feedback"
                    showSwitch
                    switchValue={settings.hapticFeedback}
                    onSwitchChange={(value) => updateSetting('hapticFeedback', value)}
                />
                <SettingRow
                    icon="🎨"
                    label="Theme"
                    value="Vibrant"
                    onPress={() => Alert.alert('Themes', 'Theme selection coming soon!')}
                />
            </View>

            {/* Calendar */}
            <SettingSection title="Calendar" />
            <View style={styles.settingGroup}>
                <SettingRow
                    icon="📅"
                    label="Week Starts On"
                    value={settings.weekStartsOnMonday ? 'Monday' : 'Sunday'}
                    onPress={() =>
                        updateSetting('weekStartsOnMonday', !settings.weekStartsOnMonday)
                    }
                />
                <SettingRow
                    icon="🌙"
                    label="Lunar Calendar"
                    value="Disabled"
                    onPress={() => Alert.alert('Lunar Calendar', 'Feature coming soon!')}
                />
            </View>

            {/* Data & Privacy */}
            <SettingSection title="Data & Privacy" />
            <View style={styles.settingGroup}>
                <SettingRow
                    icon="💾"
                    label="Export Data"
                    onPress={handleExportData}
                />
                <SettingRow
                    icon="☁️"
                    label="iCloud Sync"
                    value="Off"
                    onPress={() => Alert.alert('iCloud Sync', 'Feature coming soon!')}
                />
                <SettingRow
                    icon="🗑️"
                    label="Clear All Data"
                    onPress={handleClearAllData}
                />
            </View>

            {/* About */}
            <SettingSection title="About" />
            <View style={styles.settingGroup}>
                <SettingRow
                    icon="ℹ️"
                    label="Version"
                    value="1.0.0"
                />
                <SettingRow
                    icon="⭐"
                    label="Rate App"
                    onPress={() => Alert.alert('Rate App', 'Thank you for your support!')}
                />
                <SettingRow
                    icon="💬"
                    label="Send Feedback"
                    onPress={() => Linking.openURL('mailto:support@countdownapp.com')}
                />
                <SettingRow
                    icon="📄"
                    label="Privacy Policy"
                    onPress={() => Alert.alert('Privacy Policy', 'View privacy policy')}
                />
                <SettingRow
                    icon="📜"
                    label="Terms of Service"
                    onPress={() => Alert.alert('Terms', 'View terms of service')}
                />
            </View>



            {/* Footer */}
            <Text style={styles.footer}>
                Made with ❤️ by Deezle Studio
            </Text>

        </ScrollView >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'
    },

    sectionTitle: {
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: -0.17,
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 8,
        fontFamily: 'Zodiak Regular'
    },
    settingGroup: {
        backgroundColor: 'white',
        marginHorizontal: 16,
        borderRadius: 12,
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    settingIcon: {
        fontSize: 20,
        marginRight: 12,
        width: 28,
    },
    settingLabel: {
        fontSize: 16,
        color: '#1F2937',
        flex: 1,
        fontFamily: 'Zodiak-Black'
    },
    settingRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    settingValue: {
        fontSize: 14,
        color: '#6B7280',
        marginRight: 8,
        fontFamily: 'Zodiak-Regular'
    },
    settingChevron: {
        fontSize: 20,
    },
    statsSection: {
        marginHorizontal: 16,
        marginTop: 24,
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    statsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 16,
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
        padding: 12,
    },
    statNumber: {
        fontSize: 32,
        fontFamily: 'Zodiak-Black',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        letterSpacing: -0.17,
        fontFamily: 'Zodiak-Regular',
    },
    footer: {
        textAlign: 'center',
        color: '#9CA3AF',
        fontSize: 12,
        marginTop: 32,
        marginBottom: 16,
    },
});