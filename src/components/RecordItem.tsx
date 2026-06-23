import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ActivityRecord } from '../types/activity';
import { colors } from '../styles/colors';

export default function RecordItem({ item, onDelete }: { item: ActivityRecord; onDelete: () => void }) {
  return (
    <View style={s.card}>
      <View>
        <Text style={s.title}>{item.type} · {item.distance.toFixed(1)} km</Text>
        <Text style={s.sub}>{item.date} · {item.duration} min · {item.temperature}°</Text>
        <Text style={s.weather}>{item.weather}</Text>
      </View>
      <TouchableOpacity onPress={onDelete} style={s.deleteButton}>
        <Ionicons name="trash-outline" size={20} color={colors.danger} />
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 20, padding: 14, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: colors.text, fontSize: 15, fontWeight: '600' },
  sub: { color: colors.muted, fontSize: 12, marginTop: 4 },
  weather: { color: colors.muted, fontSize: 11, marginTop: 3, textTransform: 'capitalize' },
  deleteButton: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.card2, alignItems: 'center', justifyContent: 'center' },
});
