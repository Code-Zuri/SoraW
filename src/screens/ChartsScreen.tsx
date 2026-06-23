import React, { useCallback, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text } from 'react-native';
import { BarChart, LineChart, PieChart } from 'react-native-chart-kit';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../styles/colors';
import { ActivityRecord } from '../types/activity';
import { getRecords, seedRecords } from '../storage/recordsStorage';
import { initialRecords } from '../data/mockActivities';
import { useWeather } from '../hooks/useWeather';

const width = Dimensions.get('window').width - 32;
const chart = {
  backgroundGradientFrom: colors.card,
  backgroundGradientTo: colors.card,
  color: (opacity = 1) => `rgba(255,255,255,${opacity})`,
  labelColor: (opacity = 1) => `rgba(255,255,255,${opacity})`,
  decimalPlaces: 1,
  propsForDots: { r: '3' },
};

export default function ChartsScreen() {
  const [records, setRecords] = useState<ActivityRecord[]>([]);
  const { weather } = useWeather();

  useFocusEffect(useCallback(() => { (async () => { await seedRecords(initialRecords); setRecords(await getRecords()); })(); }, []));

  const data = records.slice(0, 7).reverse();
  const walk = records.filter((record) => record.type === 'Caminata').length;
  const run = records.filter((record) => record.type === 'Correr').length;
  const bike = records.filter((record) => record.type === 'Bicicleta').length;
  const temperatures = data.length ? data.map((record) => record.temperature) : [weather.temp];

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content}>
      <Text style={s.title}>Gráficas</Text>
      <Text style={s.section}>Distancia semanal</Text>
      <LineChart data={{ labels: data.map((_, i) => `${i + 1}`), datasets: [{ data: data.length ? data.map((x) => x.distance) : [0] }] }} width={width} height={210} chartConfig={chart} bezier style={s.chart} />

      <Text style={s.section}>Distribución de actividades</Text>
      <PieChart
        data={[
          { name: 'Caminata', population: walk, color: '#777', legendFontColor: '#fff', legendFontSize: 12 },
          { name: 'Correr', population: run, color: '#aaa', legendFontColor: '#fff', legendFontSize: 12 },
          { name: 'Bicicleta', population: bike, color: '#ddd', legendFontColor: '#fff', legendFontSize: 12 },
        ]}
        width={width}
        height={190}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="10"
        chartConfig={chart}
        style={s.chart}
      />

      <Text style={s.section}>Temperatura durante actividades</Text>
      <BarChart data={{ labels: temperatures.map((_, i) => `${i + 1}`), datasets: [{ data: temperatures }] }} width={width} height={210} yAxisLabel="" yAxisSuffix="°" chartConfig={chart} style={s.chart} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  content: { paddingBottom: 96 },
  title: { color: colors.text, fontSize: 34, fontWeight: '300', marginBottom: 16 },
  section: { color: colors.text, fontSize: 16, marginVertical: 10 },
  chart: { borderRadius: 24, marginBottom: 12 },
});
