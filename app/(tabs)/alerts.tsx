import { AlertBadge, AlertType } from '@/components/AlertBadge';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';

interface AlertItem {
    id: string;
    type: AlertType;
    message: string;
    time: string;
}

const ALERTS: AlertItem[] = [
    { id: '1', type: 'critical', message: 'High Heart Rate (120 BPM)', time: '2 mins ago' },
    { id: '2', type: 'warning', message: 'Irregular Rhythm detected', time: '15 mins ago' },
    { id: '3', type: 'info', message: 'Sensor connected successfully', time: '1 hour ago' },
    { id: '4', type: 'info', message: 'Battery level low (15%)', time: '3 hours ago' },
    { id: '5', type: 'warning', message: 'Signal lost momentarily', time: 'Yesterday' },
    { id: '6', type: 'info', message: 'Daily report generated', time: 'Yesterday' },
];

export default function AlertsScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    return (
        <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
            <View style={styles.container}>
                <Text style={[styles.title, { color: colors.text }]}>Notifications</Text>
                <FlatList
                    data={ALERTS}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <AlertBadge type={item.type} message={item.message} time={item.time} />
                    )}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        flex: 1,
        padding: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    listContent: {
        paddingBottom: 20,
    },
});
