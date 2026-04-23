export interface Task {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface LocalTask {
  id: string;
  userId: number;
  title: string;
  completed: boolean;
  isLocal: true;
}

export type TaskItem = Task | LocalTask;

export type FilterStatus = 'all' | 'completed' | 'pending';

export interface CreateTaskInput {
  title: string;
}
