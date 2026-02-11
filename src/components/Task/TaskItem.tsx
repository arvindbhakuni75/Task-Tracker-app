import { Trash2, Calendar, Flag, Folder, Pencil } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleTask, deleteTask, setEditingTask } from "../../store/taskSlice";

type Props = {
  taskId: string;
};

export default function TaskItem({ taskId }: Props) {
  const task = useAppSelector((state) =>
    state.tasks.tasks.find((t) => t.id === taskId),
  );
  const dispatch = useAppDispatch();

  if (!task) return null;

  const isOverdue =
    task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

  const priorityStyles = {
    low: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    medium: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30",
    high: "text-red-400 bg-red-500/10 border-red-500/30",
  };

  return (
    <div
      className={`
        group relative rounded-2xl border border-white/10 
        bg-gradient-to-br from-zinc-900 to-black
        p-4 transition-all duration-300
        hover:shadow-xl hover:shadow-blue-500/10
      `}
    >
      <div
        className={`absolute left-0 top-4 h-10 w-1 rounded-full 
        ${
          task.priority === "high"
            ? "bg-red-500"
            : task.priority === "medium"
              ? "bg-yellow-400"
              : "bg-emerald-400"
        }`}
      />

      <div className="flex items-start gap-4">
        <button
          onClick={() => dispatch(toggleTask(task?.id))}
          className={`
            mt-1 h-5 w-5 rounded-md border flex items-center justify-center
            transition cursor-pointer
            ${
              task.completed
                ? "bg-green-500 border-green-500"
                : "border-zinc-600 hover:border-blue-400"
            }
          `}
        >
          {task.completed && (
            <span className="h-2.5 w-2.5 rounded-sm bg-white" />
          )}
        </button>

        <div className="flex-1 space-y-2">
          <p
            className={`text-sm font-medium ${
              task.completed ? "line-through text-zinc-500" : "text-white"
            }`}
          >
            {task.title}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="flex items-center gap-1 rounded-full border border-white/10 px-2 py-0.5 text-zinc-300">
              <Folder className="h-3 w-3" />
              {task.category}
            </span>
            <span
              className={`flex items-center gap-1 rounded-full border px-2 py-0.5 capitalize ${
                priorityStyles[task.priority]
              }`}
            >
              <Flag className="h-3 w-3" />
              {task.priority}
            </span>

            {task.dueDate && (
              <span
                className={`flex items-center gap-1 rounded-full border px-2 py-0.5
                ${
                  isOverdue
                    ? "text-red-400 bg-red-500/10 border-red-500/30"
                    : "text-blue-400 bg-blue-500/10 border-blue-500/30"
                }`}
              >
                <Calendar className="h-3 w-3" />
                {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 opacity-0 group-hover:opacity-100 transition">
          <button
            onClick={() => dispatch(setEditingTask(task))}
            className="text-zinc-500 hover:text-blue-400 transition cursor-pointer px-2"
            title="Edit task"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => dispatch(deleteTask(task.id))}
            className="text-zinc-500 hover:text-red-400 transition cursor-pointer px-2"
            title="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
