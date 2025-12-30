import { NavLink, Outlet } from "react-router-dom";
import { Home, Video, FolderOpen, Settings, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const navigation = [
  { name: "Anasayfa", href: "/dashboard", icon: Home },
  { name: "Yeni Video", href: "/create-video", icon: Video },
  { name: "Videolarım", href: "/my-videos", icon: FolderOpen },
];

const management = [
  { name: "Karakterler", href: "/characters", icon: Users },
  { name: "Site Ayarları", href: "/settings", icon: Settings },
];

export default function SidebarLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200/80 z-40" data-testid="sidebar">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-manrope font-bold text-slate-900 text-lg">Emlak AI</h1>
          </div>
        </div>

        {/* Navigation */}
        <nav className="px-3 py-4" data-testid="sidebar-nav">
          <p className="px-4 text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">MENÜ</p>
          <div className="space-y-1">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                data-testid={`nav-${item.href.replace("/", "")}`}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-violet-600/10 to-blue-500/10 text-violet-600 font-medium"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </div>

          <p className="px-4 text-xs font-medium text-slate-400 uppercase tracking-wider mb-3 mt-8">YÖNETİM</p>
          <div className="space-y-1">
            {management.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                data-testid={`nav-${item.href.replace("/", "")}`}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-violet-600/10 to-blue-500/10 text-violet-600 font-medium"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      </aside>

      {/* Main content */}
      <main className="ml-64 min-h-screen" data-testid="main-content">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}
