export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: string;
  priority: TaskPriority;
  createdAt: number;
  dueDate?: string | null;
}

export type TaskFilter = "all" | "completed" | "pending";