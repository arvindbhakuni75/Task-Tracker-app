import { useEffect, useRef, useState } from "react";
import { Plus, Calendar, Flag, Folder } from "lucide-react";
import { addTask, updateTask } from "../../store/taskSlice";
import type { TaskPriority } from "../../types/taskTypes";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import Select from "../ui/Select";
import Input from "../ui/Input";
import { useDebounce } from "../../hooks/useDebounce";
import toast from "react-hot-toast";

const TASK_CATEGORIES = [
  "General",
  "Work",
  "Personal",
  "Urgent",
  "Learning",
  "Health",
  "Finance",
];

const options = [
  { label: "Low Priority", value: "low" },
  { label: "Medium Priority", value: "medium" },
  { label: "High Priority", value: "high" },
];

function Spinner() {
  return (
    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
  );
}

export default function TaskForm({ onClose }: { onClose: () => void }) {
  const dispatch = useAppDispatch();
  const editTask = useAppSelector((s) => s.tasks.editTask);
  const dateRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("low");
  const [category, setCategory] = useState("General");
  const [dueDate, setDueDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const debouncedSubmitting = useDebounce(isSubmitting, 1000);

  const categoryOptions = TASK_CATEGORIES.map((cat) => ({
    label: cat,
    value: cat,
  }));

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setCategory(editTask.category);
      setPriority(editTask.priority);
      setDueDate(editTask.dueDate || "");
    }
  }, [editTask]);

  useEffect(() => {
    if (debouncedSubmitting) {
      onClose();
      setIsSubmitting(false);
    }
  }, [debouncedSubmitting, onClose]);

  const submit = async () => {
    if (!title.trim() || isSubmitting) return;

    const toastId = toast.loading(
      editTask ? "Updating task..." : "Adding task...",
    );

    setIsSubmitting(true);

    try {
      if (editTask) {
        dispatch(
          updateTask({
            ...editTask,
            title,
            category,
            priority,
            dueDate: dueDate || null,
          }),
        );

        toast.success("Task updated successfully!", { id: toastId });
      } else {
        dispatch(
          addTask({
            id: String(Date.now()),
            title,
            completed: false,
            category,
            priority,
            dueDate: dueDate || null,
            createdAt: Date.now(),
          }),
        );

        toast.success("Task added successfully!", { id: toastId });
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.", {
        id: toastId,
      });
      setIsSubmitting(false);
    }
  };
  const priorityStyles = {
    low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    high: "bg-red-500/10 text-red-400 border-red-500/30",
  };

  return (
    <div className="relative overflow-hidden">
      <Input
        placeholder="What needs to be done?"
        value={title}
        disabled={isSubmitting}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        className="mb-4 py-3 text-base"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Select
          value={category}
          onChange={setCategory}
          icon={<Folder className="h-4 w-4" />}
          options={categoryOptions}
          disabled={isSubmitting}
        />
        <Select
          value={priority}
          onChange={(value) => setPriority(value as TaskPriority)}
          icon={<Flag className="h-4 w-4" />}
          options={options}
          disabled={isSubmitting}
        />
        <div
          className="relative cursor-pointer"
          onClick={() => dateRef.current?.showPicker()}
        >
          <Calendar className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />

          <input
            ref={dateRef}
            type="date"
            value={dueDate}
            disabled={isSubmitting}
            onChange={(e) => setDueDate(e.target.value)}
            className="
              w-full cursor-pointer rounded-xl border border-white/10
              bg-zinc-900 py-2 pl-9 pr-3
              text-sm text-white
              outline-none
              focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30
              disabled:opacity-60
              [appearance:none]
              [&::-webkit-calendar-picker-indicator]:opacity-0
              [&::-webkit-calendar-picker-indicator]:absolute
              [&::-webkit-calendar-picker-indicator]:w-full
              [&::-webkit-calendar-picker-indicator]:h-full
            "
          />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm">
        <span className="text-zinc-400">Priority:</span>
        <span
          className={`rounded-full border px-3 py-1 capitalize ${priorityStyles[priority]}`}
        >
          {priority}
        </span>
      </div>

      <button
        onClick={submit}
        disabled={!title.trim() || isSubmitting}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 font-medium text-white transition hover:scale-[1.01] hover:shadow-lg hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Spinner />
            Processing...
          </>
        ) : editTask ? (
          "Update Task"
        ) : (
          <>
            <Plus className="h-4 w-4" />
            Add Task
          </>
        )}
      </button>
    </div>
  );
}
