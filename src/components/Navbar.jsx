import { NavLink, Outlet } from "react-router-dom";
import { Home, HardDrive, Users, ClipboardList, LogOut } from "lucide-react";

export default function Navbar() {
  const links = [
    { name: "Dashboard", path: "/", icon: <Home size={18} /> },
    { name: "Assets", path: "/assets", icon: <HardDrive size={18} /> },
    { name: "Employees", path: "/employees", icon: <Users size={18} /> },
    {
      name: "Assignments",
      path: "/assignments",
      icon: <ClipboardList size={18} />,
    },
  ];

  const title = "ITManager";

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-gray-200 flex flex-col">
        <h1 className="text-2xl font-bold p-6 border-b border-gray-800 text-center text-blue-400">
          {title}
        </h1>

        {/* Navigation Links */}
        <nav className="flex-1 flex flex-col p-4 space-y-2 overflow-auto">
          <div className="space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md"
                      : "hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                {link.icon}
                <span>{link.name}</span>
              </NavLink>
            ))}
          </div>

          {/* Spacer pushes logout to bottom */}
          <div className="flex-1"></div>

          {/* Logout Button */}
          <button
            className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition-colors mb-4 justify-center"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              window.location.href = "/login";
            }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </nav>
      </div>

      {/* Page Content */}
      <div className="flex-1 overflow-auto bg-gray-100 p-6">
        <Outlet />
      </div>
    </div>
  );
}
