import React, { useState, useRef, useEffect } from "react";
import { useThemeStore } from "../store/useThemeStore";
import { PaletteIcon } from "lucide-react";
import { THEMES } from "../constants";
import { motion, AnimatePresence } from "framer-motion";

const ThemeSelector = () => {
  const { theme, setTheme } = useThemeStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="btn btn-ghost btn-circle"
      >
        <PaletteIcon className="size-6 opacity-70" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 p-1 shadow-2xl bg-base-200 backdrop-blur-lg rounded-2xl
              w-56 border border-base-content/10 max-h-80 overflow-y-auto z-20"
          >
            <div className="space-y-1">
              {THEMES.map((themeOption) => (
                <button
                  key={themeOption.name}
                  className={`w-full px-4 py-3 rounded-xl flex items-center gap-3 transition-colors
                    ${
                      theme === themeOption.name
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-base-content/5"
                    }`}
                  onClick={() => {
                    setTheme(themeOption.name);
                    setIsOpen(false);
                  }}
                >
                  <PaletteIcon className="size-4" />
                  <span className="text-sm font-medium">{themeOption.label}</span>
                  <div className="ml-auto flex gap-1">
                    {themeOption.colors.map((color, i) => (
                      <span
                        key={i}
                        className="size-2 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSelector;
