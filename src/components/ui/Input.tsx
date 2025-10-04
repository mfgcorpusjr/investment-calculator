import { type ComponentProps } from "react";

type InputProps = {
  label: string;
} & ComponentProps<"input">;

export default function Input({ label, ...rest }: InputProps) {
  return (
    <div className="w-full space-y-1">
      <label htmlFor={rest.id} className="block">
        {label}
      </label>
      <input {...rest} className="w-full border border-gray-300 rounded p-1" />
    </div>
  );
}
