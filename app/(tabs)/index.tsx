import { TaskItem } from '@/components/TaskItem';
import { TaskModal } from '@/components/TaskModal';
import { useData } from '@/contexts/DataContext';
import { Plus } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Task, TaskWithSubject } from '../../types/Database';

export default function TasksScreen() {
  const { tasks, subjects, addTask, updateTask, deleteTask, toggleTaskCompletion } = useData();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskWithSubject | null>(null);

  const handleEdit = (task: TaskWithSubject) => {
    setEditingTask(task);
    setModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Excluir Tarefa', 'Tem certeza que deseja excluir esta tarefa?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTask(id);
          } catch (error) {
            Alert.alert('Erro', 'Não foi possível excluir a tarefa.');
          }
        },
      },
    ]);
  };

  const handleToggle = async (id: string, completed: boolean) => {
    try {
      await toggleTaskCompletion(id, completed);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar a tarefa.');
    }
  };

  const handleSave = async (task: Omit<Task, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, task);
      } else {
        await addTask(task);
      }
      setEditingTask(null);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a tarefa.');
    }
  };

  const handleAdd = () => {
    if (subjects.length === 0) {
      Alert.alert(
        'Sem Disciplinas',
        'Você precisa cadastrar pelo menos uma disciplina antes de criar tarefas.',
        [{ text: 'OK' }]
      );
      return;
    }
    setEditingTask(null);
    setModalVisible(true);
  };

  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Tarefas</Text>
          <Text style={styles.subtitle}>
            {pendingTasks.length} pendente{pendingTasks.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Plus size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {tasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Nenhuma tarefa cadastrada</Text>
          <Text style={styles.emptySubtext}>
            Toque no botão + para adicionar sua primeira tarefa
          </Text>
        </View>
      ) : (
        <FlatList
          data={[...pendingTasks, ...completedTasks]}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      )}

      <TaskModal
        visible={modalVisible}
        task={editingTask}
        subjects={subjects}
        onClose={() => {
          setModalVisible(false);
          setEditingTask(null);
        }}
        onSave={handleSave}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  addButton: {
    backgroundColor: '#3B82F6',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
