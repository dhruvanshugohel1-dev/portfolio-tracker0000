import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Menu, LogOut } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10 w-full">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        <div className="flex items-center">
          <button 
            type="button" 
            className="md:hidden text-gray-500 hover:text-gray-900"
            onClick={onMenuClick}
          >
            <Menu size={24} />
          </button>
          <div className="ml-4 md:hidden text-lg font-bold text-primary-600">StockFolio</div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-sm">
            <span className="text-gray-500">Welcome, </span>
            <span className="font-semibold text-gray-900">{user?.name}</span>
          </div>
          
          <button 
            onClick={logout}
            className="flex items-center text-gray-500 hover:text-danger-500 transition-colors"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
