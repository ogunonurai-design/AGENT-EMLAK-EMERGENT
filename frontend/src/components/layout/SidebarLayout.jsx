import { NavLink, Outlet } from "react-router-dom";
import { Home, Video, FolderOpen, Settings } from "lucide-react";

const navigation = [
  { name: "Ana Sayfa", href: "/dashboard", icon: Home },
  { name: "Video Üret", href: "/create-video", icon: Video },
  { name: "Videolarım", href: "/my-videos", icon: FolderOpen },
];

export default function SidebarLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 z-40" data-testid="sidebar">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-100">
          <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">AE</span>
          </div>
          <div>
            <h1 className="font-manrope font-bold text-slate-900 text-lg">Agent Emlak</h1>
            <p className="text-xs text-slate-500">Video Oluşturucu</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="px-4 py-6 space-y-2" data-testid="sidebar-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              data-testid={`nav-${item.href.replace("/", "")}`}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100">
          <button
            className="flex items-center gap-3 px-4 py-3 w-full text-slate-600 hover:bg-slate-50 rounded-lg transition-all duration-200"
            data-testid="settings-btn"
          >
            <Settings className="w-5 h-5" />
            <span className="font-medium">Ayarlar</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-64 min-h-screen" data-testid="main-content">
        <Outlet />
      </main>
    </div>
  );
}
