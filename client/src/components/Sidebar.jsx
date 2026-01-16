


// import { NavLink, useNavigate } from 'react-router-dom';
// import { LayoutDashboard, Users, BarChart3, LogOut, X, Settings } from 'lucide-react';

// const Sidebar = ({ isOpen, onClose }) => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/login');
//   };

//   const navItems = [
//     { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
//     { name: 'Leads', icon: Users, path: '/leads' },
//     { name: 'Analytics', icon: BarChart3, path: '/analytics' },
//     {name: 'Settings', icon: Settings, path: '/settings' },
//   ];

//   return (
//     <>
//       {/* Sidebar Container */}
//       <aside 
//         className={`
//           fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 
//           transform transition-transform duration-300 ease-in-out
//           ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
//           md:translate-x-0
//         `}
//       >
//         <div className="flex flex-col h-full justify-between">
          
//           {/* Logo Area */}
//           <div className="p-6 flex items-center justify-between">
//             <div className="flex items-center">
//               <div className="h-10 w-10 brand-gradient rounded-lg flex items-center justify-center text-white font-bold text-xl">
//                 SK
//               </div>
//               <span className="ml-3 font-bold text-xl text-brand-dark">
//                 CRM
//               </span>
//             </div>
            
//             {/* Close Button (Mobile Only) */}
//             <button 
//               onClick={onClose}
//               className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-md"
//             >
//               <X size={20} />
//             </button>
//           </div>

//           {/* Navigation Links */}
//           <nav className="flex-1 flex flex-col gap-2 mt-4 px-3">
//             {navItems.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 onClick={() => onClose()} // Close sidebar when a link is clicked (Mobile UX)
//                 className={({ isActive }) =>
//                   `flex items-center px-4 py-3 rounded-lg transition-colors font-medium
//                   ${isActive 
//                     ? 'brand-gradient nav-item-active' 
//                     : 'text-gray-500 hover:bg-gray-50 hover:text-brand-orange'
//                   }`
//                 }
//               >
//                 <item.icon className={`w-5 h-5 ${item.name === 'Leads' ? '' : ''}`} />
//                 <span className="ml-3">{item.name}</span>
//               </NavLink>
//             ))}
//           </nav>

//           {/* Bottom Action (Logout) */}
//           <div className="p-4 border-t border-gray-100 mx-3 mb-2">
//             <button 
//               onClick={handleLogout}
//               className="flex items-center px-4 py-3 text-gray-500 hover:bg-red-50 hover:text-red-500 w-full transition-colors rounded-lg cursor-pointer font-medium"
//             >
//               <LogOut className="w-5 h-5" />
//               <span className="ml-3">Logout</span>
//             </button>
//           </div>

//         </div>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;



import { useLocation, NavLink, useNavigate } from 'react-router-dom'; // Added useLocation
import { LayoutDashboard, Users, BarChart3, LogOut, X, Settings } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation(); // Hook to get current path

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Leads', icon: Users, path: '/leads' },
    { name: 'Analytics', icon: BarChart3, path: '/analytics' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  // Logic to find which tab index is active
  const activeIndex = navItems.findIndex(item => {
    // Exact match for Home, 'starts with' match for others (e.g. /leads/123)
    return item.path === '/' 
      ? location.pathname === '/' 
      : location.pathname.startsWith(item.path);
  });

  return (
    <>
      {/* Sidebar Container */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0
        `}
      >
        <div className="flex flex-col h-full justify-between">
          
          {/* Logo Area */}
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center">
              <div className="h-10 w-10 brand-gradient rounded-lg flex items-center justify-center text-white font-bold text-xl">
                SK
              </div>
              <span className="ml-3 font-bold text-xl text-brand-dark">
                CRM
              </span>
            </div>
            
            <button 
              onClick={onClose}
              className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-md"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Links Area */}
          {/* We use 'relative' here so the sliding box positions itself relative to this container */}
          <nav className="flex-1 flex flex-col gap-2 mt-4 px-3 relative">
            
            {/* THE SLIDING BOX BACKGROUND */}
            {/* It only renders if we have an active index */}
            {activeIndex !== -1 && (
              <div 
                className="absolute left-3 right-3 h-12 brand-gradient rounded-lg transition-all duration-300 ease-[linear(0,0.402_7.4%,0.711_15.3%,0.929_23.7%,1.008_28.2%,1.067_33%,1.099_36.9%,1.12_41%,1.13_45.4%,1.13_50.1%,1.111_58.5%,1.019_83.2%,1.004_91.3%,1)] shadow-md"
                style={{
                  // Calculate Top Position: Index * (Height 3rem + Gap 0.5rem)
                  top: `${activeIndex * 3.5}rem` 
                }}
              />
            )}

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => onClose()}
                // We enforce h-12 (3rem) to match the math above
                className={({ isActive }) =>
                  `relative z-10 flex items-center px-4 h-12 rounded-lg transition-colors font-medium
                  ${isActive 
                    ? 'text-white'  // Active: Just white text (background is handled by the slider)
                    : 'text-gray-500 hover:bg-gray-50 hover:text-brand-orange' // Inactive: Hover effects
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="ml-3">{item.name}</span>
              </NavLink>
            ))}
          </nav>

          {/* Bottom Action (Logout) */}
          <div className="p-4 border-t border-gray-100 mx-3 mb-2">
            <button 
              onClick={handleLogout}
              className="flex items-center px-4 py-3 text-gray-500 hover:bg-red-50 hover:text-red-500 w-full transition-colors rounded-lg cursor-pointer font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span className="ml-3">Logout</span>
            </button>
          </div>

        </div>
      </aside>
    </>
  );
};

export default Sidebar;