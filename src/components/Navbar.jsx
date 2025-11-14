import { Menu, Sun, Moon } from "lucide-react";

export default function Navbar({ onMenuClick, theme, toggleTheme }) {
  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-neutral-900 dark:bg-gray-100 border-b border-neutral-800 dark:border-gray-300 flex items-center justify-between px-6 z-50">
      <h1 className="text-xl font-bold text-white dark:text-black">Panel Personal</h1>

      <div className="flex items-center gap-4">
        <button onClick={toggleTheme} className="text-white dark:text-black">
          {theme === "dark" ? <Sun size={22} /> : <Moon size={22} />}
        </button>

        <button className="text-white dark:text-black md:hidden" onClick={onMenuClick}>
          <Menu size={28} />
        </button>
      </div>
    </nav>
  );
}
