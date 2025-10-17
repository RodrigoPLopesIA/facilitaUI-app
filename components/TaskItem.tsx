import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CheckCircle2, Circle, Trash2, Edit } from 'lucide-react-native';
import { TaskWithSubject } from '@/types/database';

interface TaskItemProps {
  task: TaskWithSubject;
  onToggle: (id: string, completed: boolean) => void;
  onEdit: (task: TaskWithSubject) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const dueDate = new Date(task.due_date);
  const now = new Date();
  const isOverdue = dueDate < now && !task.completed;

  const priorityColors = {
    baixa: '#10B981',
    media: '#F59E0B',
    alta: '#EF4444',
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => onToggle(task.id, !task.completed)} style={styles.checkbox}>
        {task.completed ? (
          <CheckCircle2 size={24} color="#10B981" />
        ) : (
          <Circle size={24} color="#9CA3AF" />
        )}
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, task.completed && styles.completedText]}>
            {task.title}
          </Text>
          <View style={[styles.priorityBadge, { backgroundColor: priorityColors[task.priority] }]}>
            <Text style={styles.priorityText}>{task.priority}</Text>
          </View>
        </View>

        {task.description ? (
          <Text style={styles.description} numberOfLines={2}>
            {task.description}
          </Text>
        ) : null}

        <View style={styles.footer}>
          <View style={styles.subjectTag}>
            <View style={[styles.subjectColor, { backgroundColor: task.subject.color }]} />
            <Text style={styles.subjectName}>{task.subject.name}</Text>
          </View>

          <Text style={[styles.dueDate, isOverdue && styles.overdueDate]}>
            {dueDate.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(task)} style={styles.button}>
          <Edit size={18} color="#6B7280" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(task.id)} style={styles.button}>
          <Trash2 size={18} color="#EF4444" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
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
  checkbox: {
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subjectTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  subjectColor: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  subjectName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#4B5563',
  },
  dueDate: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  overdueDate: {
    color: '#EF4444',
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 8,
    marginLeft: 8,
  },
  button: {
    padding: 4,
  },
});
