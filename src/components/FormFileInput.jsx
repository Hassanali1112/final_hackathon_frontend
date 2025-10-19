"use client";

import { memo, useRef } from "react";

const FormFileInput = memo(
  ({
    label,
    name,
    onChange,
    error,
    accept = "image/*",
    required = false,
    ...props
  }) => {
    const fileInputRef = useRef(null);

    const handleClick = () => {
      fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
      onChange(e);
    };

    const fileName = fileInputRef.current?.files?.[0]?.name;

    return (
      <div className="space-y-2">
        <label
          htmlFor={name}
          className="block text-sm font-semibold text-gray-700"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>

        <div className="relative">
          <input
            ref={fileInputRef}
            id={name}
            name={name}
            type="file"
            accept={accept}
            onChange={handleFileChange}
            className="hidden"
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${name}-error` : undefined}
            {...props}
          />

          <button
            type="button"
            onClick={handleClick}
            className={`
              w-full px-4 py-3 border rounded-xl transition-all duration-300 outline-none
              text-left bg-white hover:bg-gray-50
              focus:ring-2 focus:ring-blue-500 focus:border-transparent
              ${
                error
                  ? "border-red-300 bg-red-50"
                  : "border-gray-300 hover:border-gray-400"
              }
            `}
          >
            <div className="flex items-center justify-between">
              <span className={fileName ? "text-gray-900" : "text-gray-500"}>
                {fileName || "Choose profile image..."}
              </span>
              <div className="flex items-center space-x-2">
                <svg
                  className="w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </div>
            </div>
          </button>
        </div>

        {error && (
          <p id={`${name}-error`} className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        {fileName && (
          <p className="text-sm text-gray-600">Selected: {fileName}</p>
        )}
      </div>
    );
  }
);

FormFileInput.displayName = "FormFileInput";

export default FormFileInput;
