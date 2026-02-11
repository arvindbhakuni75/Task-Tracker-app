import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useMemo } from "react";

import TaskItem from "./TaskItem";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { undo, redo, reorderTasks } from "../../store/taskSlice";
import Toolbar from "./TaskToolbar";
import type { TaskFilter } from "../../types/taskTypes";

type TaskListProps = {
  search?: string;
  filter: TaskFilter;
};

export default function TaskList({ search = "", filter }: TaskListProps) {
  const { tasks, history, future } = useAppSelector((s) => s.tasks);
  const dispatch = useAppDispatch();

  // TASK FILTERING
  const visibleTasks = useMemo(() => {
    if (filter === "completed") {
      return tasks.filter((t) => t.completed);
    }
    if (filter === "pending") {
      return tasks.filter((t) => !t.completed);
    }
    return tasks;
  }, [tasks, filter]);

  const filteredTasks = useMemo(() => {
    if (!search.trim()) return visibleTasks;

    const q = search.toLowerCase();
    return visibleTasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.priority.toLowerCase().includes(q),
    );
  }, [visibleTasks, search]);

  const stats = useMemo(() => {
    return {
      total: filteredTasks.length,
      high: filteredTasks.filter((t: any) => t.priority === "high").length,
      medium: filteredTasks.filter((t: any) => t.priority === "medium").length,
      low: filteredTasks.filter((t: any) => t.priority === "low").length,
    };
  }, [filteredTasks]);

  //DND
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor),
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = filteredTasks.findIndex((t) => t.id === active.id);
    const newIndex = filteredTasks.findIndex((t) => t.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const reorderedFiltered = arrayMove(filteredTasks, oldIndex, newIndex);

    // merge reordered filtered list back into original list
    const updated = [...tasks];
    let pointer = 0;

    for (let i = 0; i < updated.length; i++) {
      if (filteredTasks.some((t) => t.id === updated[i].id)) {
        updated[i] = reorderedFiltered[pointer++];
      }
    }

    dispatch(reorderTasks(updated));
  };

  const exportTasks = (type: "csv" | "json") => {
    if (type === "json") {
      download(
        new Blob([JSON.stringify(filteredTasks, null, 2)], {
          type: "application/json",
        }),
        "tasks.json",
      );
    }

    if (type === "csv") {
      const headers = ["Title", "Category", "Priority"];
      const rows = filteredTasks.map((t) =>
        [t.title, t.category, t.priority].join(","),
      );
      const csv = [headers.join(","), ...rows].join("\n");

      download(new Blob([csv], { type: "text/csv" }), "tasks.csv");
    }
  };

  const download = (blob: Blob, filename: string) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
  };

  if (!tasks.length) {
    return (
      <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-700 p-10 text-center">
        <h3 className="text-lg font-semibold text-zinc-200">No tasks yet</h3>
        <p className="mt-2 max-w-sm text-sm text-zinc-400">
          You don’t have any tasks right now. Create your first task to start
          organizing your work.
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Tip: Click on Add Task button
        </p>
      </div>
    );
  }

  if (!filteredTasks.length) {
    return (
      <div className="mt-10 rounded-xl border border-dashed border-zinc-700 p-8 text-center">
        <p className="text-sm text-zinc-400">
          No tasks found{search && ` for “${search}”`}
        </p>
        <p className="text-xs text-zinc-500 mt-1">
          Try another keyword or change filters
        </p>
      </div>
    );
  }

  return (
    <>
      <Toolbar
        stats={stats}
        canUndo={!!history.length}
        canRedo={!!future.length}
        onUndo={() => dispatch(undo())}
        onRedo={() => dispatch(redo())}
        onExport={exportTasks}
      />
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={filteredTasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="mt-4 space-y-4">
            {[...filteredTasks].reverse().map((task) => (
              <SortableTask key={task.id} id={task.id} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </>
  );
}

function SortableTask({ id }: { id: string }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={`
        rounded-2xl cursor-grab active:cursor-grabbing
        transition-all duration-200
        ${isDragging ? "scale-[1.02] shadow-lg opacity-80" : "hover:shadow-md"}
      `}
    >
      <TaskItem taskId={id} />
    </div>
  );
}
