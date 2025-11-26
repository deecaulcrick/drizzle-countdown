import THEMES from '@/constants/Themes';
import { addEventAtom } from '@/store/eventStore';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useSetAtom } from 'jotai';
import React, { useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { NotificationService } from '../utils/notifications';

export default function CreateScreen() {
    const [title, setTitle] = useState('');
    const [date, setDate] = useState(new Date());
    const [note, setNote] = useState('');
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    const [selectedDay, setSelectedDay] = useState(new Date().getDate());
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedIllustration, setSelectedIllustration] = useState(0);
    const [isLunar, setIsLunar] = useState(false);
    const [isRepeat, setIsRepeat] = useState(false);
    const [hasAlerts, setHasAlerts] = useState(true);

    const addEvent = useSetAtom(addEventAtom);



    const handleSave = async () => {
        if (!title.trim()) return;

        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        const eventDate = new Date(selectedYear, selectedMonth, selectedDay);

        const notificationId = hasAlerts
            ? await NotificationService.scheduleEventNotification(title, eventDate.toISOString())
            : null;

        addEvent({
            title: title.trim(),
            date: eventDate.toISOString(),
            note: note.trim() || undefined,
            createdAt: new Date().toISOString(),
            notificationId: notificationId || undefined,
            category: selectedCategory,
            illustration: selectedIllustration,
            isLunar,
            isRepeat,
        });

        router.back();
    };

    const getDaysInMonth = (year: number, month: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const renderCalendar = () => {
        const daysInMonth = getDaysInMonth(selectedYear, selectedMonth);
        const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
        const weeks = [];
        let days = [];

        // Add empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            days.push(<View key={`empty-${i}`} style={styles.calendarDay} />);
        }

        // Add actual days
        for (let day = 1; day <= daysInMonth; day++) {
            const isSelected = day === selectedDay;
            days.push(
                <Pressable
                    key={day}
                    style={[styles.calendarDay, isSelected && styles.calendarDaySelected]}
                    onPress={() => {
                        setSelectedDay(day);
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                >
                    <Text style={[styles.calendarDayText, isSelected && styles.calendarDayTextSelected]}>
                        {day}
                    </Text>
                </Pressable>
            );

            if (days.length === 7) {
                weeks.push(
                    <View key={`week-${weeks.length}`} style={styles.calendarWeek}>
                        {days}
                    </View>
                );
                days = [];
            }
        }

        if (days.length > 0) {
            weeks.push(
                <View key={`week-${weeks.length}`} style={styles.calendarWeek}>
                    {days}
                </View>
            );
        }

        return weeks;
    };

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    return (
        <ScrollView style={[styles.container, { backgroundColor: `${THEMES[selectedIllustration].color}30`, }]}>


            {/* Cancel and Add buttons */}
            <View style={[styles.headerButtons, { backgroundColor: THEMES[selectedIllustration].color }]}>
                <Pressable onPress={() => router.back()}>
                    <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>
                <Pressable onPress={handleSave}>
                    <Text style={styles.addText}>Add</Text>
                </Pressable>
            </View>

            {/* Countdown to section */}
            <View style={styles.titleSection}>
                <Text style={styles.countdownLabel}>Countdown to:</Text>
                <TextInput
                    style={[styles.titleInput, { color: THEMES[selectedIllustration].color }]}
                    placeholder="My Birthday!"
                    value={title}
                    onChangeText={setTitle}
                    placeholderTextColor={`${THEMES[selectedIllustration].color}70`}
                />
                <Text style={styles.dateDisplay}>
                    On {selectedDay} {monthNames[selectedMonth]} {selectedYear}
                </Text>
                {/* Header with Note */}
                <TextInput
                    style={styles.noteInput}
                    placeholder="Add a note..."
                    value={note}
                    onChangeText={setNote}
                    placeholderTextColor="#8B4513"
                    multiline
                />
            </View>

            {/* Lunar, Repeat, Alerts toggles */}
            <View style={styles.toggleRow}>
                {/* <Pressable
                    style={[styles.toggleButton, isLunar && styles.toggleButtonActive]}
                    onPress={() => {
                        setIsLunar(!isLunar);
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                >
                    <Text style={styles.toggleEmoji}>🌙</Text>
                    <Text style={styles.toggleText}>Lunar</Text>
                </Pressable> */}

                {/* <Pressable
                    style={[styles.toggleButton, isRepeat && styles.toggleButtonActive]}
                    onPress={() => {
                        setIsRepeat(!isRepeat);
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                >
                    <Text style={styles.toggleEmoji}>🔁</Text>
                    <Text style={styles.toggleText}>Repeat</Text>
                </Pressable> */}

                <Pressable
                    style={[styles.toggleButton, hasAlerts && styles.toggleButtonActive]}
                    onPress={() => {
                        setHasAlerts(!hasAlerts);
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                >
                    <Text style={styles.toggleEmoji}>🔔</Text>
                    <Text style={styles.toggleText}>Alerts</Text>
                </Pressable>
            </View>

            {/* Year selector */}
            <View style={styles.yearSelector}>
                <Pressable
                    style={styles.yearArrow}
                    onPress={() => setSelectedYear(selectedYear - 1)}
                >
                    <Text style={styles.yearArrowText}>‹</Text>
                </Pressable>
                <View style={styles.yearButtons}>
                    {[selectedYear - 1, selectedYear, selectedYear + 1].map(year => (
                        <Pressable
                            key={year}
                            style={[
                                styles.yearButton,
                                year === selectedYear && styles.yearButtonSelected,
                            ]}
                            onPress={() => setSelectedYear(year)}
                        >
                            <Text
                                style={[
                                    styles.yearButtonText,
                                    year === selectedYear && styles.yearButtonTextSelected,
                                ]}
                            >
                                {year}
                            </Text>
                        </Pressable>
                    ))}
                </View>
                <Pressable
                    style={styles.yearArrow}
                    onPress={() => setSelectedYear(selectedYear + 1)}
                >
                    <Text style={styles.yearArrowText}>›</Text>
                </Pressable>
            </View>

            {/* Month selector */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.monthScroll}>
                {monthNames.map((month, index) => (
                    <Pressable
                        key={month}
                        style={[
                            styles.monthButton,
                            index === selectedMonth && styles.monthButtonSelected,
                        ]}
                        onPress={() => {
                            setSelectedMonth(index);
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        }}
                    >
                        <Text
                            style={[
                                styles.monthButtonText,
                                index === selectedMonth && styles.monthButtonTextSelected,
                            ]}
                        >
                            {month}
                        </Text>
                    </Pressable>
                ))}
            </ScrollView>

            {/* Calendar */}
            <View style={styles.calendar}>
                <View style={styles.calendarWeek}>
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <View key={day} style={styles.calendarDay}>
                            <Text style={styles.calendarDayLabel}>{day}</Text>
                        </View>
                    ))}
                </View>
                {renderCalendar()}
            </View>

            {/* Category selector */}
            {/* <View style={styles.categoryRow}>
                {CATEGORIES.map(category => (
                    <Pressable
                        key={category}
                        style={[
                            styles.categoryButton,
                            category === selectedCategory && styles.categoryButtonSelected,
                        ]}
                        onPress={() => {
                            setSelectedCategory(category);
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        }}
                    >
                        <Text
                            style={[
                                styles.categoryButtonText,
                                category === selectedCategory && styles.categoryButtonTextSelected,
                            ]}
                        >
                            {category}
                        </Text>
                    </Pressable>
                ))}
            </View> */}

            {/* Illustration cards */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.illustrationScroll}>
                {THEMES.map((card, index) => (
                    <Pressable
                        key={index}
                        style={[
                            styles.illustrationCard,
                            { backgroundColor: card.color },
                            index === selectedIllustration && styles.illustrationCardSelected,
                        ]}
                        onPress={() => {
                            setSelectedIllustration(index);
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                        }}
                    >

                    </Pressable>
                ))}
            </ScrollView>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
    },
    noteInput: {
        paddingTop: 30,
        fontSize: 14,
        color: '#8B4513',
        minHeight: 80,
        fontStyle: 'italic',
        fontFamily: 'Zodiak-Italic'
    },
    headerButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 24,
        marginBottom: 20,
    },
    cancelText: {
        fontSize: 16,
        color: '#DC2626',
        fontFamily: 'Zodiak-Black'
    },
    addText: {
        fontSize: 16,
        color: '#DC2626',
        fontFamily: 'Zodiak-Black'
    },
    titleSection: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    countdownLabel: {
        fontSize: 14,
        color: '#8B4513',
        marginBottom: 10,
        fontFamily: 'Zodiak-Black',
    },
    titleInput: {
        fontSize: 32,
        marginBottom: 20,
        fontFamily: 'Zodiak-Black'
    },
    dateDisplay: {
        fontSize: 16,
        fontFamily: 'Zodiak-Black',
        color: '#8B4513',
    },
    toggleRow: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        gap: 10,
        marginBottom: 20,
    },
    toggleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 12,
        gap: 6,
    },
    toggleButtonActive: {
        backgroundColor: '#fff',
    },
    toggleEmoji: {
        fontSize: 16,
    },
    toggleText: {
        fontSize: 14,
        color: '#8B4513',
        fontWeight: '600',
    },
    yearSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        gap: 12,
    },
    yearArrow: {
        width: 40,
        height: 40,
        backgroundColor: 'rgba(139, 69, 19, 0.2)',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    yearArrowText: {
        fontSize: 24,
        color: '#8B4513',
        fontWeight: 'bold',
    },
    yearButtons: {
        flexDirection: 'row',
        gap: 8,
    },
    yearButton: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
    },
    yearButtonSelected: {
        backgroundColor: '#DC2626',
    },
    yearButtonText: {
        fontSize: 16,
        color: '#8B4513',
        fontWeight: '600',
    },
    yearButtonTextSelected: {
        color: 'white',
    },
    monthScroll: {
        marginBottom: 16,
        paddingLeft: 20,
    },
    monthButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
        marginRight: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
    },
    monthButtonSelected: {
        backgroundColor: '#DC2626',
    },
    monthButtonText: {
        fontSize: 14,
        color: '#8B4513',
        fontWeight: '600',
    },
    monthButtonTextSelected: {
        color: 'white',
    },
    calendar: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    calendarWeek: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-start',
        marginBottom: 8,
        // width: '100%',
    },
    calendarDay: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    calendarDayLabel: {
        fontSize: 12,
        color: '#8B4513',
        fontWeight: '600',
    },
    calendarDaySelected: {
        backgroundColor: '#DC2626',
        borderRadius: 20,
    },
    calendarDayText: {
        fontSize: 14,
        color: '#8B4513',
    },
    calendarDayTextSelected: {
        color: 'white',
        fontWeight: 'bold',
    },
    categoryRow: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        gap: 8,
        marginBottom: 20,
    },
    categoryButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
    },
    categoryButtonSelected: {
        backgroundColor: '#DC2626',
    },
    categoryButtonText: {
        fontSize: 14,
        color: '#8B4513',
        fontWeight: '600',
    },
    categoryButtonTextSelected: {
        color: 'white',
    },
    illustrationScroll: {
        paddingLeft: 20,
        marginBottom: 40,
    },
    illustrationCard: {
        width: 60,
        height: 60,
        borderRadius: 60,
        marginRight: 12,
        padding: 16,
        justifyContent: 'space-between',
    },
    illustrationCardSelected: {
        borderWidth: 3,
        borderColor: 'white',
    },
    daysLeftBadge: {
        alignSelf: 'flex-start',
    },
    daysLeftNumber: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
    },
    daysLeftText: {
        fontSize: 10,
        color: 'white',
        fontWeight: 'bold',
    },
    illustrationEmoji: {
        fontSize: 48,
        textAlign: 'center',
    },
    illustrationLabel: {
        fontSize: 14,
        color: 'white',
        textAlign: 'center',
        fontWeight: '600',
    },
});