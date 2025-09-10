import React, { useState } from "react";

// Eye icons
export function EyeOpenIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function EyeClosedIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M17.94 17.94L6.06 6.06M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function InputField({
  label,
  placeholder = "",
  helperText,
  disabled = false,
  loading = false,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
  theme = "light"
}) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const sizeClasses = size === "sm" ? "text-sm py-1 px-2"
    : size === "lg" ? "text-lg py-3 px-4"
    : "text-base py-2 px-3";

  const gradientBg = error
    ? "from-red-300 via-red-400 to-red-300"
    : success
    ? "from-green-300 via-green-400 to-green-300"
    : theme === "light"
    ? "from-pink-300 via-pink-400 to-pink-300"
    : "from-pink-500 via-pink-600 to-pink-500";

  const outlinedWrapperCls = `rounded-lg p-[2px] bg-gradient-to-r ${gradientBg} bg-[length:200%_200%] animate-gradient transition-shadow duration-300 ${focused ? "shadow-[0_4px_20px_rgba(0,0,0,0.2)]" : "shadow-sm"}`;

  const baseInputCls = `w-full appearance-none ${sizeClasses} focus:outline-none transition-all duration-300 bg-white text-black placeholder-gray-400
    ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${loading ? "pr-10" : ""}`;

  const validate = (val) => {
    if (type === "password") {
      if (val.length < 8) return "Password must be at least 8 characters";
      if (!/[A-Za-z]/.test(val)) return "Password must include at least one letter";
      if (!/[0-9]/.test(val)) return "Password must include at least one number";
      if (!/[!@#$%^&*(),.?\":{}|<>]/.test(val)) return "Password must include at least one special character";
    }
    return "";
  };

  const handleChange = (e) => {
    const val = e.target.value;
    setValue(val);
    const err = validate(val);
    setError(err);
    setSuccess(!err && val.length > 0);
  };

  const handleClear = () => {
    setValue("");
    setError(validate(""));
    setSuccess(false);
  };

  const outerTextColor = "text-gray-400";

  return (
    <div className="flex flex-col w-full max-w-md relative">
      {label && <label className={`mb-1 text-sm font-medium ${theme === "dark" ? "text-white" : "text-gray-700"}`}>{label}</label>}
      <div className={variant === "outlined" ? outlinedWrapperCls : ""}>
        <div className={`relative rounded-md ${variant === "outlined" ? "bg-white transition-transform duration-300 " + (focused ? "scale-105" : "scale-100") : ""}`}>
          <input
            type={type === "password" && variant === "outlined" && !showPassword ? "password" : "text"}
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled || loading}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`${baseInputCls} px-3`}
          />
          {clearable && value && !disabled && !loading && (
            <button onClick={handleClear} type="button" className="absolute right-10 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900">
              ✕
            </button>
          )}
          {type === "password" && variant === "outlined" && (
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900 w-5 h-5">
              {showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
            </button>
          )}
          {loading && (
            <div className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6">
              <svg className="animate-spin w-6 h-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
              </svg>
            </div>
          )}
        </div>
      </div>
      {error && <p className={`text-xs mt-2 ${outerTextColor}`}>{error}</p>}
      {success && <p className={`text-xs mt-2 ${outerTextColor}`}>✅ Password looks good!</p>}
      {!error && !success && helperText && <p className={`text-xs mt-2 ${outerTextColor}`}>{helperText}</p>}
    </div>
  );
}
