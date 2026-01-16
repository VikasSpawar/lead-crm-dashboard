

import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8F9FA] overflow-hidden">
      
      {/* 1. Mobile Header (Visible only on mobile) */}
      <div className="md:hidden fixed top-0 w-full bg-white h-16 border-b border-gray-200 z-40 flex items-center px-4 justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 rounded-md  hover:bg-orange-100 text-gray-600"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="h-10 w-10 brand-gradient rounded-lg flex items-center justify-center text-white font-bold text-xl">
                SK
              </div>
          <span className="font-bold text-lg text-gray-800">CRM</span>
        </div>
        
      </div>

      {/* 2. Sidebar with Mobile Slide Logic */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      {/* 3. Mobile Overlay (Darkens background when menu is open) */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
        ></div>
      )}

      {/* 4. Main Content Area */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 overflow-y-auto w-full">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;