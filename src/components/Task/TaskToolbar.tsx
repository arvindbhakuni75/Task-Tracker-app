import { Download, RotateCcw, RotateCw } from "lucide-react";

function Toolbar({ stats, canUndo, canRedo, onUndo, onRedo, onExport }: any) {
  console.log("stats", stats);
  return (
    <div
      className="
      flex flex-wrap items-center justify-between gap-4
      p-4 rounded-2xl
      border border-zinc-800
      bg-gradient-to-br from-zinc-900/80 to-zinc-950/80
      backdrop-blur
    "
    >
      <div className="flex flex-col sm:flex-row gap-2 text-xs items-center">
        <div className="font-semibold text-2xl text-white">Task List</div>
        <div className="flex gap-2 items-center ml-2">
          <Stat label="High" value={stats.high} color="text-red-400" />
          <Stat label="Medium" value={stats.medium} color="text-yellow-400" />
          <Stat label="Low" value={stats.low} color="text-green-400" />
        </div>
      </div>

      <div className="flex gap-2">
        <Btn disabled={!canUndo} onClick={onUndo}>
          <RotateCcw size={14} /> Undo
        </Btn>
        <Btn disabled={!canRedo} onClick={onRedo}>
          <RotateCw size={14} /> Redo
        </Btn>

        <div className="relative group">
          <Btn>
            <Download size={14} /> Export
          </Btn>

          <div
            className="
              absolute right-0 bottom-full mb-2 w-32
              rounded-xl border border-zinc-800 bg-zinc-900
              shadow-lg
              opacity-0 scale-95
              group-hover:opacity-100 group-hover:scale-100
              transition
              z-50
              text-white
              overflow-hidden
            "
          >
            <ExportItem onClick={() => onExport("csv")} label="CSV" />
            <ExportItem onClick={() => onExport("json")} label="JSON" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Toolbar;

const Btn = ({ children, ...props }: any) => (
  <button
    {...props}
    className="
      flex items-center gap-1.5 px-3 py-1.5
      text-xs rounded-lg
      border border-zinc-700 bg-zinc-800
      hover:bg-zinc-900
      disabled:opacity-40 disabled:cursor-not-allowed
      transition text-white cursor-pointer
    "
  >
    {children}
  </button>
);

const Stat = ({ label, value, color = "text-white" }: any) => (
  <div className="px-3 py-1 h-6 rounded-full bg-zinc-800 flex gap-1">
    <span className="text-zinc-400">{label}</span>
    <span className={`font-semibold ${color}`}>{value}</span>
  </div>
);

const ExportItem = ({ label, onClick }: any) => (
  <button
    onClick={onClick}
    className="w-full px-3 py-2 text-xs text-left hover:bg-zinc-800"
  >
    Export {label}
  </button>
);
