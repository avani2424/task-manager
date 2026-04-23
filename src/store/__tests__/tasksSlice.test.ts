import tasksReducer, {
  addLocalTask,
  toggleApiTaskCompletion,
  toggleLocalTaskCompletion,
} from '@/store/tasksSlice';
import { LocalTask } from '@/types/task';

const mockLocalTask: LocalTask = {
  id: 'local-123',
  userId: 0,
  title: 'Test task',
  completed: false,
  isLocal: true,
};

describe('tasksSlice', () => {
  const initialState = { localTasks: [], toggledTasks: {} };

  it('returns the initial state', () => {
    expect(tasksReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  it('addLocalTask prepends a task to localTasks', () => {
    const state = tasksReducer(initialState, addLocalTask(mockLocalTask));
    expect(state.localTasks).toHaveLength(1);
    expect(state.localTasks[0]).toEqual(mockLocalTask);
  });

  it('addLocalTask prepends (most recent first)', () => {
    const first = tasksReducer(initialState, addLocalTask(mockLocalTask));
    const second = tasksReducer(
      first,
      addLocalTask({ ...mockLocalTask, id: 'local-456', title: 'Second task' })
    );
    expect(second.localTasks[0].id).toBe('local-456');
    expect(second.localTasks[1].id).toBe('local-123');
  });

  it('toggleApiTaskCompletion stores the flipped value in toggledTasks', () => {
    const state = tasksReducer(
      initialState,
      toggleApiTaskCompletion({ id: 1, currentStatus: false })
    );
    expect(state.toggledTasks[1]).toBe(true);
  });

  it('toggleApiTaskCompletion flips an already-overridden task', () => {
    const withToggle = tasksReducer(
      initialState,
      toggleApiTaskCompletion({ id: 1, currentStatus: false })
    );
    // toggledTasks[1] is now true; toggle again
    const toggled = tasksReducer(
      withToggle,
      toggleApiTaskCompletion({ id: 1, currentStatus: false })
    );
    expect(toggled.toggledTasks[1]).toBe(false);
  });

  it('toggleLocalTaskCompletion flips a local task completion', () => {
    const withTask = tasksReducer(initialState, addLocalTask(mockLocalTask));
    const toggled = tasksReducer(withTask, toggleLocalTaskCompletion('local-123'));
    expect(toggled.localTasks[0].completed).toBe(true);
  });
});
