import type { RootState } from "../store/store";

export const selectFilteredTasks = (
  state: RootState,
  status: "all" | "completed" | "active",
  search: string
) => {
  return (state.tasks as { tasks: any[] }).tasks.filter(task => {
    const statusMatch =
      status === "all"
        ? true
        : status === "completed"
        ? task.completed
        : !task.completed;

    const searchMatch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return statusMatch && searchMatch;
  });
};
