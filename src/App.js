import React, { useState, useEffect } from "react";
import InputField from "./InputField";

export default function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div className={`min-h-screen p-6 flex flex-col items-center justify-center gap-10 transition-colors duration-500 ${theme === "light" ? "bg-white text-gray-800" : "bg-purple-800 text-white"}`}>
      <div className="w-full flex justify-end">
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className={`px-4 py-2 rounded-lg border font-medium text-sm ${theme === "light" ? "text-black bg-white border-gray-300" : "text-purple-800 bg-white border-purple-300"}`}>
          {theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
        </button>
      </div>

      <h2 className="text-xl font-semibold mb-4">Password Field (outlined)</h2>
      <InputField label="Password" placeholder="Enter password..." type="password"
        variant="outlined" clearable helperText="At least 8 chars, 1 letter, 1 number, 1 special char"
        theme={theme} loading={false} />

      <h2 className="text-xl font-semibold mb-4">Password Field (filled, loading)</h2>
      <InputField label="Password" placeholder="Loading..." type="password"
        variant="filled" clearable helperText="Example loading state"
        theme={theme} loading={true} />

      <h2 className="text-xl font-semibold mb-4">Password Field (ghost, disabled)</h2>
      <InputField label="Password" placeholder="Disabled input" type="password"
        variant="ghost" helperText="Disabled input example"
        theme={theme} disabled={true} />
    </div>
  );
}