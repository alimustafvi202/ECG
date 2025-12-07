import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';

interface ECGGraphProps {
    data: number[];
}

const { width } = Dimensions.get('window');
const HEIGHT = 200;

export function ECGGraph({ data }: ECGGraphProps) {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    // Create SVG path from data
    const path = data.map((y, index) => {
        const x = (index / 200) * width; // Scale to width
        return `${index === 0 ? 'M' : 'L'} ${x} ${y + 50}`; // Offset Y to center
    }).join(' ');

    return (
        <View style={[styles.container, { backgroundColor: colors.card }]}>
            <Svg height={HEIGHT} width={width}>
                {/* Grid lines */}
                {Array.from({ length: 10 }).map((_, i) => (
                    <Line
                        key={`h-${i}`}
                        x1="0"
                        y1={i * 20}
                        x2={width}
                        y2={i * 20}
                        stroke={colors.border}
                        strokeWidth="0.5"
                        opacity={0.5}
                    />
                ))}
                {Array.from({ length: 20 }).map((_, i) => (
                    <Line
                        key={`v-${i}`}
                        x1={i * (width / 20)}
                        y1="0"
                        x2={i * (width / 20)}
                        y2={HEIGHT}
                        stroke={colors.border}
                        strokeWidth="0.5"
                        opacity={0.5}
                    />
                ))}

                {/* ECG Waveform */}
                <Path
                    d={path}
                    fill="none"
                    stroke={colors.secondary}
                    strokeWidth="2"
                />
            </Svg>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: HEIGHT,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
});
