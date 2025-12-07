import { AlertBadge } from '@/components/AlertBadge';
import { ECGGraph } from '@/components/ECGGraph';
import { HeartRateDisplay } from '@/components/HeartRateDisplay';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useECGData } from '@/hooks/useECGData';
import { Battery, Wifi } from 'lucide-react-native';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { data, heartRate } = useECGData();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.text }]}>Hello, Dr. Ali</Text>
            <Text style={[styles.subtitle, { color: colors.text }]}>Monitoring Patient: John Doe</Text>
          </View>
          <View style={styles.statusIcons}>
            <Wifi size={20} color={colors.success} style={{ marginRight: 10 }} />
            <Battery size={20} color={colors.text} />
          </View>
        </View>

        {/* ECG Graph */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Real-Time ECG</Text>
          <ECGGraph data={data} />
        </View>

        {/* Vitals Row */}
        <View style={styles.row}>
          <HeartRateDisplay heartRate={heartRate} />

          {/* Placeholder for SpO2 or other metric */}
          <View style={[styles.card, { backgroundColor: colors.card, width: '45%' }]}>
            <Text style={[styles.cardLabel, { color: colors.text }]}>SpO2</Text>
            <Text style={[styles.cardValue, { color: colors.text }]}>98%</Text>
            <Text style={[styles.cardStatus, { color: colors.success }]}>Normal</Text>
          </View>
        </View>

        {/* Recent Alerts */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Alerts</Text>
          <AlertBadge type="critical" message="High Heart Rate detected" time="2 mins ago" />
          <AlertBadge type="warning" message="Irregular Rhythm" time="15 mins ago" />
          <AlertBadge type="info" message="Sensor connected" time="1 hour ago" />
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
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardValue: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  cardStatus: {
    fontSize: 12,
    marginTop: 8,
    fontWeight: '500',
  },
});
