import React from 'react';

interface InputProps<T> {
  label: string;
  path: string;
  value?: T;
  checked?: boolean;
  onChange: (path: string, value: any) => void;
  [key: string]: any; // Allow other props like step, min, max
}

const FormControlWrapper: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex flex-col space-y-2">
    <label className="text-sm font-medium text-gray-400">{label}</label>
    {children}
  </div>
);

export const TextInput: React.FC<InputProps<string>> = ({ label, path, value, onChange, ...props }) => (
  <FormControlWrapper label={label}>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(path, e.target.value)}
      className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
      {...props}
    />
  </FormControlWrapper>
);

export const NumberInput: React.FC<InputProps<number>> = ({ label, path, value, onChange, ...props }) => (
  <FormControlWrapper label={label}>
    <input
      type="number"
      value={value}
      onChange={(e) => onChange(path, e.target.valueAsNumber || 0)}
      className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
      {...props}
    />
  </FormControlWrapper>
);

export const CheckboxInput: React.FC<InputProps<boolean>> = ({ label, path, checked, onChange }) => (
    <div className="flex items-center pt-6">
        <input
            id={path}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(path, e.target.checked)}
            className="h-5 w-5 rounded border-gray-500 bg-gray-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
        />
        <label htmlFor={path} className="ml-3 text-sm font-medium text-gray-300 cursor-pointer">
            {label}
        </label>
    </div>
);


export const TextAreaInput: React.FC<InputProps<string>> = ({ label, path, value, onChange, ...props }) => (
    <FormControlWrapper label={label}>
      <textarea
        value={value}
        onChange={(e) => onChange(path, e.target.value)}
        rows={4}
        className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
        {...props}
      />
      <p className="text-xs text-gray-500">Phân cách các mục bằng dấu phẩy.</p>
    </FormControlWrapper>
);
