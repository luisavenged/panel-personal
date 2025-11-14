import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useTheme } from "../hooks/useTheme";
import { useState } from "react";

export default function DashboardLayout({ children }) {
  const { theme, toggleTheme } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-950 dark:bg-gray-100 text-white dark:text-black transition-colors">

      <Navbar onMenuClick={() => setMenuOpen(true)} theme={theme} toggleTheme={toggleTheme} />

      <Sidebar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <main className={`pt-20 p-6 transition-all duration-300 ${collapsed ? "md:pl-[80px]" : "md:pl-[288px]"}`}>
        {children}
      </main>

    </div>
  );
}
