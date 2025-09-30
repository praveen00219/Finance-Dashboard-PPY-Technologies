"use client";

import { Moon, Sun, Download } from "lucide-react";
import { useTheme } from "next-themes";
import { exportElementToPdf } from "@/lib/pdf";

const items = [
  "CRM",
  "Utilities",
  "Insurance",
  "Assets",
  "Mutual",
  "Research",
  "Transact Online",
  "Goal GPS",
  "Financial Planning",
  "Wealth Report",
  "Other",
];

export function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="w-full bg-[var(--brand-red)] text-white">
      <div className="container-app px-4">
        <div className="flex items-center gap-3 h-12">
          <div className="font-semibold tracking-wide">Wealth Elite</div>
          <nav className="hidden md:flex items-center gap-5 text-sm ml-6">
            {items.map((item) => (
              <a key={item} className="hover:underline underline-offset-4 opacity-95">
                {item}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button
              aria-label="Dark Mode"
              className="h-8 w-8 rounded bg-white/10 hover:bg-white/20 grid place-items-center"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              aria-label="Download PDF"
              className="h-8 px-2 rounded bg-white text-[var(--brand-red)] flex items-center gap-1 text-xs font-semibold"
              onClick={() => exportElementToPdf("dashboard-root")}
            >
              <Download size={14} /> PDF
            </button>
            <div className="text-xs opacity-90 ml-2">LOGOUT</div>
          </div>
        </div>
      </div>
    </div>
  );
}


