import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/lib/axios';
import { Task } from '@/types/task';

async function fetchTasks(): Promise<Task[]> {
  const { data } = await axiosInstance.get<Task[]>('/todos');
  return data;
}

async function fetchTaskById(id: string): Promise<Task> {
  const { data } = await axiosInstance.get<Task>(`/todos/${id}`);
  return data;
}

export function useTasks() {
  return useQuery<Task[], Error>({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useTask(id: string) {
  return useQuery<Task, Error>({
    queryKey: ['tasks', id],
    queryFn: () => fetchTaskById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}
