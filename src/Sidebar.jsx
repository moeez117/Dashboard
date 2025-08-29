import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  X as Close,
  BarChart3,
  Car as CarIcon,
  Users,
  DollarSign,
  ShoppingCart,
  Rss,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/",       label: "Overview", Icon: BarChart3,    iconClass: "text-blue-600" },
  { to: "/cars",   label: "Cars",     Icon: CarIcon,      iconClass: "text-purple-500" },
  { to: "/users",  label: "Users",    Icon: Users,        iconClass: "text-pink-500" },
  { to: "/sales",  label: "Sales",    Icon: DollarSign,   iconClass: "text-emerald-500" },
  { to: "/orders", label: "Orders",   Icon: ShoppingCart, iconClass: "text-orange-500" },
  { to: "/blogs",  label: "Blogs",    Icon: Rss,          iconClass: "text-amber-500" },
];

export default function Sidebar() {
  // Desktop collapse (persisted)
  const [collapsed, setCollapsed] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sidebarCollapsed") || "false"); }
    catch { return false; }
  });
  useEffect(() => {
    try { localStorage.setItem("sidebarCollapsed", JSON.stringify(collapsed)); } catch {}
  }, [collapsed]);

  // Mobile drawer (right side)
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll when drawer is open
  useEffect(() => {
    const original = document.body.style.overflow;
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = original || "";
    return () => { document.body.style.overflow = original || ""; };
  }, [mobileOpen]);

  // Close on ESC
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setMobileOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const itemBase =
    "group relative flex items-center gap-3 rounded-md px-4 py-3 " +
    "transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 " +
    "border-l-4";

  const asideClasses = [
    "bg-white border-r border-gray-100 shadow-sm",
    "h-full md:h-screen overflow-y-auto",
    "transition-all duration-300 motion-reduce:transition-none",
    "hidden md:block md:sticky md:top-0",
    collapsed ? "md:w-24" : "md:w-72",
  ].join(" ");

  return (
    <>
      {/* Mobile hamburger on the RIGHT */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed z-40 right-3 top-3 md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/90 backdrop-blur border border-gray-200 text-blue-600 shadow hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-400"
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      {/* Desktop sidebar (left) */}
      <aside className={asideClasses} aria-label="Sidebar">
        <div className="hidden md:flex p-4">
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="flex items-center justify-center w-10 h-10 rounded-md text-blue-600 hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-400"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <Menu size={22} />
          </button>
        </div>

        <ul className="mt-2 md:mt-4 space-y-4 md:space-y-6 p-4 md:p-0">
          {NAV_ITEMS.map(({ to, label, Icon, iconClass }) => (
            <li key={label}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  [
                    itemBase,
                    isActive
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-transparent hover:border-blue-300 hover:bg-blue-50",
                  ].join(" ")
                }
              >
                <Icon size={22} className={iconClass} aria-hidden="true" />
                {!collapsed && <span className="text-blue-700 font-semibold">{label}</span>}
                {collapsed && (
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-2 whitespace-nowrap rounded-md bg-gray-900 text-white text-xs px-2 py-1 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                  >
                    {label}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer PANEL on the RIGHT */}
      <aside
        className={[
          "fixed inset-y-0 right-0 z-50 md:hidden",        // right side anchor
          "w-72 max-w-[85vw] bg-white border-l border-gray-100 shadow-xl", // border-l because it's on the right
          "transition-transform duration-300",
          mobileOpen ? "translate-x-0" : "translate-x-full", // slide in/out from right
        ].join(" ")}
        aria-label="Mobile Sidebar"
        aria-hidden={!mobileOpen}
      >
        <div className="p-3 border-b border-gray-100 flex items-center justify-between">
          <div className="font-semibold text-blue-700">Menu</div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-rose-600 hover:bg-rose-50 focus-visible:ring-2 focus-visible:ring-rose-400"
            aria-label="Close menu"
          >
            <Close size={20} />
          </button>
        </div>

        <nav className="p-3">
          <ul className="space-y-2">
            {NAV_ITEMS.map(({ to, label, Icon, iconClass }) => (
              <li key={label}>
                <NavLink
                  to={to}
                  end={to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3 rounded-md px-4 py-3 transition",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                      isActive
                        ? "bg-blue-50 text-blue-700 border-r-4 border-blue-500" // border on the opening edge
                        : "hover:bg-blue-50 border-r-4 border-transparent",
                    ].join(" ")
                  }
                >
                  <Icon size={22} className={iconClass} aria-hidden="true" />
                  <span className="text-blue-700 font-semibold">{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
