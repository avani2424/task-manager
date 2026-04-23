import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LocalTask } from '@/types/task';

interface TasksState {
  localTasks: LocalTask[];
  toggledTasks: Record<number, boolean>;
}

const initialState: TasksState = {
  localTasks: [],
  toggledTasks: {},
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addLocalTask: (state, action: PayloadAction<LocalTask>) => {
      state.localTasks.unshift(action.payload);
    },
    toggleApiTaskCompletion: (state, action: PayloadAction<{ id: number; currentStatus: boolean }>) => {
      const { id, currentStatus } = action.payload;
      // Optimistic toggle: if already overridden, flip it; otherwise flip from API value
      if (id in state.toggledTasks) {
        state.toggledTasks[id] = !state.toggledTasks[id];
      } else {
        state.toggledTasks[id] = !currentStatus;
      }
    },
    toggleLocalTaskCompletion: (state, action: PayloadAction<string>) => {
      const task = state.localTasks.find((t) => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },
  },
});

export const { addLocalTask, toggleApiTaskCompletion, toggleLocalTaskCompletion } = tasksSlice.actions;
export default tasksSlice.reducer;
