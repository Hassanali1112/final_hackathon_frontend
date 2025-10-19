"use client";

import { memo } from "react";

const FormInput = memo(
  ({
    label,
    name,
    type = "text",
    value,
    onChange,
    placeholder,
    error,
    required = false,
    ...props
  }) => {
    return (
      <div className="space-y-2" >
        <label
          htmlFor={name}
          className="block text-sm font-semibold text-gray-700"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`
          w-full px-4 py-3 border rounded-xl transition-all duration-300 outline-none
          focus:ring-2 focus:ring-blue-500 focus:border-transparent
          ${
            error
              ? "border-red-300 bg-red-50 focus:ring-red-500"
              : "border-gray-300 hover:border-gray-400"
          }
        `}
          {...props}
        />
        {error && (
          <p id={`${name}-error`} className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

FormInput.displayName = "FormInput";

export default FormInput;
