import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 md:ml-64">
        {/* Mobile Header */}
        <div className="md:hidden bg-white shadow px-4 py-3 flex items-center">
          <button
            onClick={() => setSidebarOpen(true)}
            className="mr-3"
          >
            <Menu size={24} />
          </button>

          <h1 className="font-bold text-lg">
            EMS
          </h1>
        </div>

        <div className="p-4">
          {children}
        </div>
      </div>
    </div>
  );
}

export default MainLayout;