import { forwardRef, type InputHTMLAttributes } from "react";


type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: React.ReactNode;
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ icon, className = "", ...props }, ref) => {
    return (
      <div className="relative w-full">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">
            {icon}
          </span>
        )}

        <input
          ref={ref}
          {...props}
          className={`
            w-full rounded-xl border border-white/10
            bg-zinc-900 px-4 py-2 text-sm text-white
            placeholder:text-zinc-500 outline-none
            transition focus:border-blue-500
            focus:ring-2 focus:ring-blue-500/30
            ${icon ? "pl-9" : ""}
            ${className}
          `}
        />
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
