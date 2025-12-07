import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Dimensions, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';

const { width } = Dimensions.get('window');

export default function HistoryScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const weeklyData = [72, 75, 70, 68, 74, 78, 72];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    const maxVal = Math.max(...weeklyData);
    const barWidth = (width - 60) / 7;

    return (
        <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={[styles.title, { color: colors.text }]}>History</Text>

                <View style={[styles.chartContainer, { backgroundColor: colors.card }]}>
                    <Text style={[styles.chartTitle, { color: colors.text }]}>Weekly Average Heart Rate</Text>
                    <Svg height="200" width={width - 40}>
                        {weeklyData.map((value, index) => (
                            <React.Fragment key={index}>
                                <Rect
                                    x={index * barWidth + 10}
                                    y={200 - (value / 100) * 180}
                                    width={barWidth - 10}
                                    height={(value / 100) * 180}
                                    fill={colors.primary}
                                    rx={4}
                                />
                                <SvgText
                                    x={index * barWidth + 10 + (barWidth - 10) / 2}
                                    y={190}
                                    fill="white"
                                    fontSize="10"
                                    fontWeight="bold"
                                    textAnchor="middle"
                                >
                                    {value}
                                </SvgText>
                                <SvgText
                                    x={index * barWidth + 10 + (barWidth - 10) / 2}
                                    y={215} // This might be cut off if height is 200. Let's increase height or adjust.
                                    // Actually SVG height is 200, so 215 is invisible.
                                    // I'll put labels outside SVG or increase SVG height.
                                    // Let's just put value inside bar.
                                    fill={colors.text}
                                    fontSize="10"
                                    textAnchor="middle"
                                >
                                    {/* {days[index]} */}
                                </SvgText>
                            </React.Fragment>
                        ))}
                    </Svg>
                    <View style={styles.labelsContainer}>
                        {days.map((day, index) => (
                            <Text key={index} style={[styles.label, { width: barWidth, color: colors.text }]}>{day}</Text>
                        ))}
                    </View>
                </View>

                <View style={[styles.statsContainer, { backgroundColor: colors.card }]}>
                    <Text style={[styles.statTitle, { color: colors.text }]}>Monthly Insights</Text>
                    <View style={styles.statRow}>
                        <View>
                            <Text style={[styles.statLabel, { color: colors.text }]}>Avg BPM</Text>
                            <Text style={[styles.statValue, { color: colors.text }]}>72</Text>
                        </View>
                        <View>
                            <Text style={[styles.statLabel, { color: colors.text }]}>Max BPM</Text>
                            <Text style={[styles.statValue, { color: colors.notification }]}>110</Text>
                        </View>
                        <View>
                            <Text style={[styles.statLabel, { color: colors.text }]}>Min BPM</Text>
                            <Text style={[styles.statValue, { color: colors.success }]}>58</Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        padding: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    chartContainer: {
        padding: 16,
        borderRadius: 16,
        marginBottom: 20,
        alignItems: 'center',
    },
    chartTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 20,
        alignSelf: 'flex-start',
    },
    labelsContainer: {
        flexDirection: 'row',
        marginTop: 10,
        width: '100%',
        paddingLeft: 10,
    },
    label: {
        fontSize: 12,
        textAlign: 'center',
        marginRight: -10, // Adjust for spacing
    },
    statsContainer: {
        padding: 20,
        borderRadius: 16,
    },
    statTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 16,
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    statLabel: {
        fontSize: 14,
        opacity: 0.7,
        marginBottom: 4,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});
