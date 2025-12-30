import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Home, Video, FolderOpen, Settings, Users, Sparkles, Menu, X, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const closeSidebar = () => setSidebarOpen(false);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <h1 className="font-manrope font-bold text-slate-900">Emlak AI</h1>
        </div>
        <button
          onClick={() => setSidebarOpen(true)}
          className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 transition-colors"
          data-testid="mobile-menu-btn"
        >
          <Menu className="w-6 h-6 text-slate-700" />
        </button>
      </header>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSidebar}
              className="lg:hidden fixed inset-0 bg-black/50 z-50"
              data-testid="sidebar-backdrop"
            />
            
            {/* Mobile Sidebar */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="lg:hidden fixed left-0 top-0 h-full w-72 bg-white z-50 shadow-2xl"
              data-testid="mobile-sidebar"
            >
              {/* Close Button */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h1 className="font-manrope font-bold text-slate-900 text-lg">Emlak AI</h1>
                </div>
                <button
                  onClick={closeSidebar}
                  className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 transition-colors"
                  data-testid="close-sidebar-btn"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="px-3 py-6" data-testid="mobile-sidebar-nav">
                <p className="px-4 text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">MENÜ</p>
                <div className="space-y-1">
                  {navigation.map((item) => (
                    <NavLink
                      key={item.name}
                      to={item.href}
                      onClick={closeSidebar}
                      data-testid={`mobile-nav-${item.href.replace("/", "")}`}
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
                      onClick={closeSidebar}
                      data-testid={`mobile-nav-${item.href.replace("/", "")}`}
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

              {/* Logout Button - Mobile */}
              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    closeSidebar();
                    handleLogout();
                  }}
                  className="flex items-center gap-3 px-4 py-3 w-full text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
                  data-testid="mobile-logout-btn"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Çıkış Yap</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200/80 z-40" data-testid="sidebar">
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

        {/* Logout Button - Desktop */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
            data-testid="logout-btn"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Çıkış Yap</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="lg:ml-64 min-h-screen pt-16 lg:pt-0" data-testid="main-content">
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
