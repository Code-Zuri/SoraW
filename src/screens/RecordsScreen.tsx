import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../styles/colors';
import { ActivityRecord, ActivityType } from '../types/activity';
import { deleteRecord, getRecords, seedRecords } from '../storage/recordsStorage';
import { initialRecords } from '../data/mockActivities';
import RecordItem from '../components/RecordItem';

const filters: Array<'Todos' | ActivityType> = ['Todos', 'Caminata', 'Correr', 'Bicicleta'];

export default function RecordsScreen() {
  const [records, setRecords] = useState<ActivityRecord[]>([]);
  const [filter, setFilter] = useState<'Todos' | ActivityType>('Todos');

  const load = async () => {
    await seedRecords(initialRecords);
    setRecords(await getRecords());
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const visible = filter === 'Todos' ? records : records.filter((record) => record.type === filter);

  async function remove(id: string) {
    await deleteRecord(id);
    load();
  }

  return (
    <View style={s.container}>
      <Text style={s.title}>Registros</Text>
      <View style={s.filters}>
        {filters.map((item) => (
          <TouchableOpacity key={item} onPress={() => setFilter(item)} style={[s.filter, filter === item && s.active]}>
            <Text style={s.filterText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RecordItem item={item} onDelete={() => remove(item.id)} />}
        ListEmptyComponent={<Text style={s.empty}>Aún no hay registros.</Text>}
        contentContainerStyle={s.list}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  title: { color: colors.text, fontSize: 34, fontWeight: '300', marginBottom: 16 },
  filters: { flexDirection: 'row', gap: 8, marginBottom: 14, flexWrap: 'wrap' },
  filter: { backgroundColor: colors.card, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16 },
  active: { backgroundColor: colors.pill },
  filterText: { color: colors.text },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 40 },
  list: { paddingBottom: 90 },
});
