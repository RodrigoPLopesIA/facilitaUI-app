import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Trash2, Edit } from 'lucide-react-native';
import { Subject } from '@/types/database';

interface SubjectItemProps {
  subject: Subject;
  onEdit: (subject: Subject) => void;
  onDelete: (id: string) => void;
}

export function SubjectItem({ subject, onEdit, onDelete }: SubjectItemProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.colorIndicator, { backgroundColor: subject.color }]} />
      <Text style={styles.name}>{subject.name}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(subject)} style={styles.button}>
          <Edit size={20} color="#6B7280" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(subject.id)} style={styles.button}>
          <Trash2 size={20} color="#EF4444" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  colorIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    padding: 8,
  },
});
