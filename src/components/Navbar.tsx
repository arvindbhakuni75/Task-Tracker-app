import { Plus, Search, Layers } from "lucide-react";
import Input from "./ui/Input";

type NavbarProps = {
  onAddTask?: () => void;
  search?: string;
  onSearchChange?: (value: string) => void;
};

export default function Navbar({
  onAddTask,
  search,
  onSearchChange,
}: NavbarProps) {

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-r from-zinc-900/90 to-black/90 border-b border-white/10">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Layers className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-semibold leading-tight">
              Task Tracker
            </h1>
            <p className="text-xs text-zinc-400">Task Manager</p>
          </div>
        </div>
        <div className="hidden md:flex flex-1 max-w-md relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
          <Input
            icon={<Search className="h-4 w-4" />}
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => onSearchChange?.(e.target.value)}
          />
        </div>
        <button
          onClick={onAddTask}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-500/30 transition hover:scale-[1.05]"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </div>
    </header>
  );
}
