import { NavLink } from "react-router-dom";
import {
  IoTime,
  IoSettings,
  IoChevronBack,
  IoChevronForward,
  IoSunny,
  IoMoon,
} from "react-icons/io5";
import { FaBowlFood, FaReceipt } from "react-icons/fa6";
import { BiSolidFoodMenu, BiSolidDashboard  } from "react-icons/bi";

import { useTheme } from "../../contexts/theme";
import Footer from "./Footer";

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

const Sidebar = ({ isCollapsed, setIsCollapsed }: SidebarProps) => {
  const { theme, toggleTheme } = useTheme();
  const menuItems = [
    { path: "/dashboard", icon: BiSolidDashboard , label: "Dashboard" },
    { path: "/products", icon: FaBowlFood , label: "Products" },
    { path: "/sales", icon: BiSolidFoodMenu, label: "Sales" },
    { path: "/expenses", icon: FaReceipt, label: "Expenses" },
    { path: "/history", icon: IoTime, label: "History" },
    { path: "/settings", icon: IoSettings, label: "Settings" },
  ];

  return (
    <>
      {/* Overlay cuando el sidebar está expandido en tablet/móvil */}
      {!isCollapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      <aside
        className={`
          fixed lg:relative z-50
          h-screen border-r
          flex flex-col
          transition-all duration-300 ease-in-out bg-[var(--bg-sidebar)] border-[var(--border-color)]
          ${isCollapsed ? "max-[426px]:hidden relative w-20 lg:w-72" : "fixed w-72"}
        `}
      >
        {/* Header con Logo */}
        <div className="p-4 lg:p-6">
          <div
            className={`flex items-center lg:justify-start gap-3
            ${isCollapsed ? " justify-center" : "justify-start"}`}
          >
            {/* Abreviatura cuando está colapsado */}
            <div
              className={`
              flex items-center justify-center text-[var(--text-base)] font-bold text-lg
              ${isCollapsed ? "inline lg:hidden" : "hidden"}
            `}
            >
              MR
            </div>
            {/* Texto del Logo */}
            <div
              className={`
              transition-all duration-300 overflow-hidden
              ${isCollapsed ? "hidden lg:inline" : "inline"}
            `}
            >
              <h2 className="text-lg font-semibold whitespace-nowrap text-[var(--text-primary)]">
                My Restaurant
              </h2>
              <p className="text-sm whitespace-nowrap text-[var(--text-secondary)]">
                Management
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 px-4 lg:px-3">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg
                transition-all duration-200
                ${isCollapsed ? "justify-center lg:justify-start px-0 lg:px-4 py-3 lg:py-3 " : "bg-transparent justify-start px-4 py-3 "}
                ${!isCollapsed && isActive ? "nav-item-active bg-[var(--bg-base)]" : !isCollapsed ? "nav-item font-thin" : "lg:nav-item-active "}
                ${isCollapsed && !isActive ? "nav-item font-thin" : ""}
              `
              }
              onClick={() => {
                if (window.innerWidth < 1024 && !isCollapsed) {
                  setIsCollapsed(true);
                }
              }}
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex items-center justify-center rounded-lg transition-all duration-200 
                    ${isActive && isCollapsed ? "bg-[var(--bg-base)] text-[var(--text-primary-alternative)] p-2 lg:bg-transparent lg:p-0 lg:text-[var(--text-base)]" : ""}
                  `}
                  >
                    <item.icon size={20} className="flex-shrink-0" />
                  </span>
                  <span
                    className={`
                    font-medium text-[15px] whitespace-nowrap transition-all duration-300 hover:font-bold
                    ${isCollapsed ? "hidden lg:inline" : "inline "}
                    ${isActive ? "nav-item-active nav-item-active:hover" : ""}
                  `}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}

          {/* Botón Toggle - visible solo hasta lg, debajo de los items */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`
              lg:hidden flex items-center gap-3 px-4 py-3 rounded-lg
              nav-item
              transition-all duration-200
              ${isCollapsed ? "justify-center" : "justify-start"}
            `}
          >
            {isCollapsed ? (
              <IoChevronForward size={20} className="flex-shrink-0" />
            ) : (
              <IoChevronBack size={20} className="flex-shrink-0" />
            )}
            <span
              className={`
              font-medium text-[15px] whitespace-nowrap transition-all duration-300
              ${isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"}
            `}
            >
              Collapse
            </span>
          </button>
        </nav>

        <button
          onClick={toggleTheme}
          className={`
              w-full flex items-center gap-3 px-8 py-3 rounded-lg
              nav-item
              transition-all duration-200
              ${isCollapsed ? "justify-center lg:justify-start" : "justify-start"}
            `}
        >
          {theme === "dark" ? (
            <IoMoon size={20} className="flex-shrink-0" />
          ) : (
            <IoSunny size={20} className="flex-shrink-0" />
          )}
          <span
            className={`
                font-medium text-[15px] whitespace-nowrap transition-all duration-300
                ${isCollapsed ? "w-0 opacity-0 lg:w-auto lg:opacity-100" : "w-auto opacity-100"}
              `}
          >
            {theme === "dark" ? "Dark Mode" : "Light Mode"}
          </span>
        </button>

        {/* Botón de Tema - al final del sidebar */}
        <div className="mt-auto p-1 lg:p-2 border-t border-[var(--border-color)]">
          <Footer />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
