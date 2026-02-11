import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { loadTasks, saveTasks } from "../utils/localStorage";
import type { Task } from "../types/taskTypes";

interface TaskState {
  tasks: Task[];
  history: Task[][];
  future: Task[][];
  editTask: Task | null;
}

const initialState: TaskState = {
  tasks: loadTasks(),
  history: [],
  future: [],
  editTask: null,
};

const cloneTasks = (tasks: Task[]) => tasks.map((task) => ({ ...task })); // helper for immutability in undo/redo stacks

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<Task>) {
      state.history.push(cloneTasks(state.tasks));
      state.future = [];

      state.tasks.push(action.payload);
      saveTasks(state.tasks);
    },

    toggleTask(state, action: PayloadAction<string>) {
      state.history.push(cloneTasks(state.tasks));
      state.future = [];

      state.tasks = state.tasks.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task,
      );

      saveTasks(state.tasks);
    },

    deleteTask(state, action: PayloadAction<string>) {
      state.history.push(cloneTasks(state.tasks));
      state.future = [];

      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      saveTasks(state.tasks);
    },

    reorderTasks(state, action: PayloadAction<Task[]>) {
      state.history.push(cloneTasks(state.tasks));
      state.future = [];

      state.tasks = action.payload;
      saveTasks(state.tasks);
    },

    undo(state) {
      if (state.history.length === 0) return;

      const previous = state.history.pop();
      if (!previous) return;

      state.future.push(cloneTasks(state.tasks));
      state.tasks = previous;

      saveTasks(state.tasks);
    },

    redo(state) {
      if (state.future.length === 0) return;

      const next = state.future.pop();
      if (!next) return;

      state.history.push(cloneTasks(state.tasks));
      state.tasks = next;

      saveTasks(state.tasks);
    },

    updateTask(state, action: PayloadAction<Task>) {
      state.history.push(cloneTasks(state.tasks));
      state.future = [];

      const updatedTask = action.payload;

      state.tasks = state.tasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      );

      saveTasks(state.tasks);
    },

    setEditingTask(state, action: PayloadAction<Task>) {
      state.editTask = action.payload;
    },

    clearEditingTask(state) {
      state.editTask = null;
    },
  },
});

export const {
  addTask,
  toggleTask,
  deleteTask,
  reorderTasks,
  updateTask,
  undo,
  redo,
  setEditingTask,
  clearEditingTask,
} = taskSlice.actions;

export default taskSlice.reducer;
