import { Link } from 'react-router-dom';
import { LayoutDashboard, Users } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="w-64 bg-white shadow-md p-6">
      <h2 className="text-xl font-bold mb-6">Student CRM</h2>
      <nav>
        <Link to="/" className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded">
          <LayoutDashboard size={20} /> Dashboard
        </Link>
        <Link to="/students" className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded">
          <Users size={20} /> Students
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
