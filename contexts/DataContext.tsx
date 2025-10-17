import { supabase } from '@/lib/supabase';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Subject, Task, TaskWithSubject } from '../types/Database';
import { useAuth } from './AuthContext';

interface DataContextType {
  subjects: Subject[];
  tasks: TaskWithSubject[];
  loading: boolean;
  addSubject: (name: string, color: string) => Promise<void>;
  updateSubject: (id: string, name: string, color: string) => Promise<void>;
  deleteSubject: (id: string) => Promise<void>;
  addTask: (task: Omit<Task, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskCompletion: (id: string, completed: boolean) => Promise<void>;
  refreshData: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const { session } = useAuth();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [tasks, setTasks] = useState<TaskWithSubject[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    if (!session?.user) {
      setSubjects([]);
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      const [subjectsResponse, tasksResponse] = await Promise.all([
        supabase.from('subjects').select('*').order('name'),
        supabase.from('tasks').select('*, subject:subjects(*)').order('due_date')
      ]);

      if (subjectsResponse.error) throw subjectsResponse.error;
      if (tasksResponse.error) throw tasksResponse.error;

      setSubjects(subjectsResponse.data || []);
      setTasks(tasksResponse.data || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [session]);

  const addSubject = async (name: string, color: string) => {
    if (!session?.user) throw new Error('Not authenticated');

    const { error } = await supabase.from('subjects').insert({
      user_id: session.user.id,
      name,
      color
    });

    if (error) throw error;
    await loadData();
  };

  const updateSubject = async (id: string, name: string, color: string) => {
    const { error } = await supabase.from('subjects').update({ name, color }).eq('id', id);
    if (error) throw error;
    await loadData();
  };

  const deleteSubject = async (id: string) => {
    const { error } = await supabase.from('subjects').delete().eq('id', id);
    if (error) throw error;
    await loadData();
  };

  const addTask = async (task: Omit<Task, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    if (!session?.user) throw new Error('Not authenticated');

    const { error } = await supabase.from('tasks').insert({
      ...task,
      user_id: session.user.id
    });

    if (error) throw error;
    await loadData();
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    const { error } = await supabase.from('tasks').update(updates).eq('id', id);
    if (error) throw error;
    await loadData();
  };

  const deleteTask = async (id: string) => {
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) throw error;
    await loadData();
  };

  const toggleTaskCompletion = async (id: string, completed: boolean) => {
    const { error } = await supabase.from('tasks').update({ completed }).eq('id', id);
    if (error) throw error;
    await loadData();
  };

  return (
    <DataContext.Provider value={{
      subjects,
      tasks,
      loading,
      addSubject,
      updateSubject,
      deleteSubject,
      addTask,
      updateTask,
      deleteTask,
      toggleTaskCompletion,
      refreshData: loadData
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
