import { ChevronDown } from "lucide-react";

type Option = {
  label: string;
  value: string;
};

type SelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  icon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
};

export default function Select({
  value,
  onChange,
  options,
  icon,
  disabled = false,
  className = "",
}: SelectProps) {
  return (
    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-2.5 text-zinc-400">
          {icon}
        </span>
      )}

      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`
          w-full appearance-none rounded-xl border border-white/10
          bg-zinc-900 py-2 pr-9
          text-sm text-white
          outline-none transition
          focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30
          ${icon ? "pl-9" : "pl-3"}
          ${disabled ? "cursor-not-allowed opacity-60" : ""}
          ${className}
        `}
      >
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="bg-zinc-900 text-sm"
          >
            {opt.label}
          </option>
        ))}
      </select>

      <ChevronDown
        className={`
          pointer-events-none absolute right-3 top-3 h-4 w-4
          ${disabled ? "text-zinc-600" : "text-zinc-400"}
        `}
      />
    </div>
  );
}
