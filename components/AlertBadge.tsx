import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AlertTriangle, Info, XCircle } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export type AlertType = 'critical' | 'warning' | 'info';

interface AlertBadgeProps {
    type: AlertType;
    message: string;
    time: string;
}

export function AlertBadge({ type, message, time }: AlertBadgeProps) {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const getIcon = () => {
        switch (type) {
            case 'critical':
                return <XCircle size={20} color={colors.notification} />;
            case 'warning':
                return <AlertTriangle size={20} color={colors.warning} />;
            case 'info':
            default:
                return <Info size={20} color={colors.tint} />;
        }
    };

    const getBackgroundColor = () => {
        switch (type) {
            case 'critical':
                return 'rgba(255, 23, 68, 0.1)';
            case 'warning':
                return 'rgba(255, 214, 0, 0.1)';
            case 'info':
            default:
                return 'rgba(30, 144, 255, 0.1)';
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: getBackgroundColor() }]}>
            <View style={styles.iconContainer}>{getIcon()}</View>
            <View style={styles.content}>
                <Text style={[styles.message, { color: colors.text }]}>{message}</Text>
                <Text style={[styles.time, { color: colors.text }]}>{time}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        marginBottom: 8,
    },
    iconContainer: {
        marginRight: 12,
    },
    content: {
        flex: 1,
    },
    message: {
        fontSize: 14,
        fontWeight: '600',
    },
    time: {
        fontSize: 12,
        opacity: 0.6,
        marginTop: 2,
    },
});
