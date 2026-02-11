import { CheckCircle2, ListTodo, Clock } from "lucide-react";
import { useAppSelector } from "../store/hooks";
import type { TaskFilter } from "../types/taskTypes";

const accentClasses = {
  indigo: {
    border: "border-indigo-500",
    text: "text-indigo-400",
    ring: "ring-indigo-500/30",
  },
  emerald: {
    border: "border-emerald-500",
    text: "text-emerald-400",
    ring: "ring-emerald-500/30",
  },
  amber: {
    border: "border-amber-500",
    text: "text-amber-400",
    ring: "ring-amber-500/30",
  },
};

type TopPanelProps = {
  activeFilter: TaskFilter;
  onChange: (filter: TaskFilter) => void;
};

export default function TopPanel({ activeFilter, onChange }: TopPanelProps) {
  const { tasks } = useAppSelector((s) => s.tasks);

  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.length - completed;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatusCard
        label="Total Tasks"
        value={tasks.length}
        icon={<ListTodo size={22} />}
        active={activeFilter === "all"}
        onClick={() => onChange("all")}
        gradient="from-indigo-500 to-indigo-700"
        accent="indigo"
      />
      <StatusCard
        label="Completed"
        value={completed}
        icon={<CheckCircle2 size={22} />}
        active={activeFilter === "completed"}
        onClick={() => onChange("completed")}
        gradient="from-emerald-500 to-emerald-700"
        accent="emerald"
      />
      <StatusCard
        label="Pending"
        value={pending}
        icon={<Clock size={22} />}
        active={activeFilter === "pending"}
        onClick={() => onChange("pending")}
        gradient="from-amber-500 to-amber-700"
        accent="amber"
      />
    </div>
  );
}

function StatusCard({
  label,
  value,
  icon,
  active,
  onClick,
  gradient,
  accent,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
  gradient: string;
  accent: "indigo" | "emerald" | "amber";
}) {
  const colors = accentClasses[accent];

  return (
    <button
      onClick={onClick}
      className={`
        group relative overflow-hidden
        rounded-2xl p-5 text-left
        border transition-all duration-300
        bg-gradient-to-br ${gradient}
        ${
          active
            ? `${colors.border} ring-2 ${colors.ring} shadow-xl scale-[1.03]`
            : "border-zinc-800 hover:border-zinc-700 hover:shadow-md"
        }
      `}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-white/10 to-transparent" />

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-sm text-white font-semibold text-[18px]">
            {label}
          </p>
          <p className="text-3xl font-semibold mt-1 text-white">{value}</p>
        </div>

        <div
          className={`
            p-3 rounded-xl transition
            ${active ? "bg-white/25" : "bg-white/25"}
          `}
        >
          {icon}
        </div>
      </div>

      {active && (
        <span
          className={`
            absolute bottom-3 right-6
            text-xs font-medium text-white
          `}
        >
          Active Tab
        </span>
      )}
    </button>
  );
}
