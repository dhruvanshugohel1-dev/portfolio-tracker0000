import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, Briefcase, List, Clock, User, Settings, PieChart, Users } from 'lucide-react';

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  
  const clientLinks = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Portfolio', path: '/portfolio', icon: <Briefcase size={20} /> },
    { name: 'Market Watch', path: '/market', icon: <List size={20} /> },
    { name: 'Transactions', path: '/transactions', icon: <Clock size={20} /> },
    { name: 'Profile', path: '/profile', icon: <User size={20} /> },
  ];

  const adminLinks = [
    { name: 'Admin Dashboard', path: '/admin', icon: <PieChart size={20} /> },
    { name: 'Manage Users', path: '/admin/users', icon: <Users size={20} /> },
    { name: 'System Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ];

  const renderNavLinks = (links) => (
    <div className="space-y-1">
      {links.map((link) => (
        <NavLink
          key={link.name}
          to={link.path}
          className={({ isActive }) =>
            `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              isActive 
                ? 'bg-primary-50 text-primary-600 font-medium' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`
          }
        >
          {link.icon}
          <span>{link.name}</span>
        </NavLink>
      ))}
    </div>
  );

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 hidden md:block">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-primary-600">StockFolio</h2>
      </div>
      
      <nav className="px-4 py-2">
        <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu</p>
        {renderNavLinks(clientLinks)}

        {user?.role === 'admin' && (
          <div className="mt-8">
            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Admin Panel</p>
            {renderNavLinks(adminLinks)}
          </div>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
