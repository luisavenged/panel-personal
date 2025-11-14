import { Home, BarChart3, Users, Settings, ChevronLeft, ChevronRight } from "lucide-react";

export default function Sidebar({ menuOpen, setMenuOpen, collapsed, setCollapsed }) {
  return (
    <>
      {/* Overlay solo en móvil */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed top-16 left-0 h-full 
        bg-neutral-900 dark:bg-white
        border-r border-neutral-800 dark:border-gray-300
        z-50 transform transition-all duration-300
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
        ${collapsed ? "w-20" : "w-64 md:w-72"}
      `}
      >

        {/* Botón colapsar — SOLO PC */}
        <button
          className="
            hidden md:block absolute -right-1 top-1 
            bg-neutral-800 dark:bg-gray-200
            hover:bg-neutral-700 dark:hover:bg-gray-300
            text-white dark:text-black
            rounded-full p-1 border
            border-neutral-700 dark:border-gray-400
          "
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight size={18} className="text-white dark:text-black" />
          ) : (
            <ChevronLeft size={18} className="text-white dark:text-black" />
          )}
        </button>

        <div className="p-6">
          {!collapsed && (
            <h2 className="text-lg font-semibold mb-6 text-white dark:text-black">
              Menú
            </h2>
          )}

          <nav className="space-y-4">
            <a className="flex items-center gap-3 hover:text-blue-400 
                          text-white dark:text-black">
              <Home size={20} className="text-white dark:text-black" />
              {!collapsed && "Inicio"}
            </a>

            <a className="flex items-center gap-3 hover:text-blue-400 
                          text-white dark:text-black">
              <BarChart3 size={20} className="text-white dark:text-black" />
              {!collapsed && "Dashboard"}
            </a>

            <a className="flex items-center gap-3 hover:text-blue-400 
                          text-white dark:text-black">
              <Users size={20} className="text-white dark:text-black" />
              {!collapsed && "Usuarios"}
            </a>

            <a className="flex items-center gap-3 hover:text-blue-400 
                          text-white dark:text-black">
              <Settings size={20} className="text-white dark:text-black" />
              {!collapsed && "Configuración"}
            </a>
          </nav>
        </div>
      </aside>
    </>
  );
}
