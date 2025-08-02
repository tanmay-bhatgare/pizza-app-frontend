import React from "react";

const Select = ({
  value,
  onChange,
  options = [],
  className = "",
  name = "",
  placeholder = "select an option",
  disabled = false,
}) => {
  return (
    <select
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className={`px-1 py-2 flex-1 border rounded bg-[var(--bg)] text-[var(--text)] 
        focus:outline-none disabled:bg-gray-100 ${className}`}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
