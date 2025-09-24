import React, { useState, useLayoutEffect, useRef } from "react";
import { Link, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Demo: URL Input Field with Tailwind + URL() check + dynamic padding fix + label
 * -------------------------------------------------
 * - Label above input, left-aligned: "Zound FM: Your podcasts, reimagined."
 * - Uses URL() constructor with auto-scheme to detect domain-only input like "abc.com".
 * - Dynamic right padding ensures placeholder/text never overlaps the action button.
 */

function looksLikeUrl(input) {
  const s = (input || "").trim();
  if (!s || /\s/.test(s)) return false;
  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(s);
  const candidate = hasScheme ? s : `https://${s}`;
  try {
    const u = new URL(candidate);
    if (!u.hostname || !u.hostname.includes(".")) return false;
    return true;
  } catch {
    return false;
  }
}

export default function UrlInputDemo() {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const btnRef = useRef(null);
  const [padRight, setPadRight] = useState(16);

  const isUrl = looksLikeUrl(value);

  // Update right padding based on button width
  useLayoutEffect(() => {
    const trimmed = value.trim();
    if (!trimmed) {
      setPadRight(16);
      return;
    }
    const el = btnRef.current;
    if (!el) return;
    const update = () => setPadRight(el.offsetWidth + 16);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [value, isUrl]);

  const colorSet = isUrl
    ? {
        border: "border-green-200",
        focus: "focus:ring-green-200",
        icon: "text-green-500",
        button:
          "bg-green-100 border-green-200 text-green-700 hover:bg-green-200",
        bg: "bg-green-50",
      }
    : {
        border: "border-yellow-300",
        focus: "focus:ring-yellow-300",
        icon: "text-slate-400",
        button:
          "bg-yellow-100 border-yellow-300 text-amber-700 hover:bg-yellow-200",
        bg: "bg-yellow-50",
      };

  const transitionClasses = "transition-colors duration-200 ease-in-out";

  return (
    <div className="min-h-dvh flex items-center justify-center bg-slate-50">
      {/* Fixed width container */}
      <div className="w-[500px] p-8 space-y-2">
        {/* Label above input */}
        <label className="block text-sm font-medium text-slate-600">
          Zound FM:{" "}
          <span className="font-normal">Your podcasts, reimagined.</span>
        </label>

        {/* Input field wrapper */}
        <div className={`relative group ${transitionClasses}`}>
          <span
            className={`absolute inset-y-0 left-4 flex items-center ${transitionClasses} ${colorSet.icon}`}
          >
            {isUrl ? (
              <Link className={`w-5 h-5 ${transitionClasses}`} />
            ) : (
              <Search className={`w-5 h-5 ${transitionClasses}`} />
            )}
          </span>

          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={
              focused ? "Show, people, topic, or URL…" : "Search podcast…"
            }
            className={`w-full rounded-full pl-11 py-3 border-2 shadow-sm ${transitionClasses} ${colorSet.border} ${colorSet.bg} focus:outline-none focus:ring-2 ${colorSet.focus} text-slate-800 placeholder-slate-500`}
            style={{ paddingRight: padRight }}
          />

          <div className="absolute inset-y-0 right-3 flex items-center">
            <AnimatePresence mode="wait" initial={false}>
              {value.trim().length > 0 && (
                <motion.button
                  key={isUrl ? "follow" : "search"}
                  initial={{ opacity: 0, x: 10, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className={`rounded-full px-3 py-1 text-sm shadow-sm ${transitionClasses} ${colorSet.button}`}
                  ref={btnRef}
                >
                  {isUrl ? "Follow ↵" : "Search ↵"}
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

