import { NavLink, Outlet } from "react-router-dom";
import { TeamOutlined, UserOutlined } from "@ant-design/icons";

const LayoutAdmin = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-gray-700 flex items-center justify-center">
          <UserOutlined className="text-3xl mr-2" />
          <span>Admin Panel</span>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <NavLink
            to="/employees"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-gray-200 transition-all duration-200 
              ${isActive ? "bg-blue-600 shadow-md" : "hover:bg-gray-800"}`
            }
          >
            <TeamOutlined className="text-lg" />
            <span className="font-medium">Nhân viên</span>
          </NavLink>

        </nav>

        <div className="p-4 border-t border-gray-700 text-sm text-center text-gray-400">
          © 2025 HR Management
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">

        <div className="mb-6 text-gray-600">
          <span className="font-semibold">Dashboard</span> / Nhân viên
        </div>

        <div className="bg-white shadow-lg rounded-lg p-6 min-h-[80vh]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default LayoutAdmin;
