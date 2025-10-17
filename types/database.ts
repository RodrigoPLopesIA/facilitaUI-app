export interface Subject {
  id: string;
  user_id: string;
  name: string;
  color: string;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  subject_id: string;
  title: string;
  description: string;
  due_date: string;
  completed: boolean;
  priority: 'baixa' | 'media' | 'alta';
  created_at: string;
  updated_at: string;
}

export interface TaskWithSubject extends Task {
  subject: Subject;
}
