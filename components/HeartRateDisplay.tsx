import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Heart } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

interface HeartRateDisplayProps {
    heartRate: number;
}

export function HeartRateDisplay({ heartRate }: HeartRateDisplayProps) {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const scaleAnim = new Animated.Value(1);

    useEffect(() => {
        const pulse = Animated.sequence([
            Animated.timing(scaleAnim, {
                toValue: 1.2,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
        ]);

        const loop = Animated.loop(pulse);
        loop.start();

        return () => loop.stop();
    }, []);

    return (
        <View style={[styles.container, { backgroundColor: colors.card }]}>
            <View style={styles.header}>
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                    <Heart size={24} color={colors.notification} fill={colors.notification} />
                </Animated.View>
                <Text style={[styles.label, { color: colors.text }]}>Heart Rate</Text>
            </View>
            <View style={styles.valueContainer}>
                <Text style={[styles.value, { color: colors.text }]}>{heartRate}</Text>
                <Text style={[styles.unit, { color: colors.text }]}>BPM</Text>
            </View>
            <Text style={[styles.status, { color: colors.secondary }]}>Normal Sinus Rhythm</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        borderRadius: 16,
        width: '45%',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 8,
    },
    valueContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    value: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    unit: {
        fontSize: 14,
        marginLeft: 4,
        opacity: 0.7,
    },
    status: {
        fontSize: 12,
        marginTop: 8,
        fontWeight: '500',
    },
});
