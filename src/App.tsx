import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import TaskForm from "./components/Task/TaskForm";
import TaskList from "./components/Task/TaskList";
import TopPanel from "./components/TopPanel";
import Modal from "./components/ui/Modal";
import { useDebounce } from "./hooks/useDebounce";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { clearEditingTask } from "./store/taskSlice";
import type { TaskFilter } from "./types/taskTypes";

const DELAY = 400;

function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const editTask = useAppSelector((state) => state?.tasks.editTask);
  const dispatch = useAppDispatch();
  const debouncedSearch = useDebounce(search, DELAY);

  useEffect(() => {
    if (editTask) setIsTaskModalOpen(true);
  }, [editTask]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Navbar
        search={search}
        onSearchChange={setSearch}
        onAddTask={() => setIsTaskModalOpen(true)}
      />
      <main className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        <TopPanel activeFilter={filter} onChange={setFilter} />
        <TaskList search={debouncedSearch} filter={filter} />

        <Modal
          title={editTask ? "Edit Task" : "Create New Task"}
          open={isTaskModalOpen}
          onClose={() => {
            setIsTaskModalOpen(false);
            dispatch(clearEditingTask());
          }}
        >
          <TaskForm
            onClose={() => {
              setIsTaskModalOpen(false);
              dispatch(clearEditingTask());
            }}
          />
        </Modal>
      </main>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
    </div>
  );
}

export default App;
