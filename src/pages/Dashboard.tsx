import { useState } from 'react';
import { Menu, X, LogOut, Users, Home, FileText, DollarSign } from 'lucide-react';
import Navigation from '../components/Navigation';
import EmployeePage from './EmployeePage';
import DepartmentPage from './DepartmentPage';
import SalaryPage from './SalaryPage';
import ReportsPage from './ReportsPage';

interface DashboardProps {
  user: { username: string };
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [currentPage, setCurrentPage] = useState('employee');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'employee':
        return <EmployeePage />;
      case 'department':
        return <DepartmentPage />;
      case 'salary':
        return <SalaryPage />;
      case 'reports':
        return <ReportsPage />;
      default:
        return <EmployeePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-white to-pink-200">
      <nav className="bg-white/80 backdrop-blur shadow-md sticky top-0 z-50 border-b border-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-extrabold text-purple-700 tracking-wide">
              SmartPark EPMS
            </h1>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-purple-700 hover:bg-purple-100 transition"
            >
              {mobileMenuOpen ? <X size={24} className="text-purple-700" /> : <Menu size={24} className="text-purple-700" />}
            </button>

            <div className="hidden md:flex items-center gap-6">
              <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
              <div className="flex items-center gap-4 pl-6 border-l border-gray-300">
                <span className="text-sm text-purple-700">
                  Welcome, <span className="font-semibold text-purple-700">{user.username}</span>
                </span>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-pink-200 text-pink-700 rounded-xl hover:bg-pink-300 transition font-medium"
                >
                  <LogOut size={18} className="text-pink-700" /> Logout
                </button>
              </div>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 space-y-4 pb-4">
              <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
              <div className="flex flex-col gap-3 border-t pt-4 border-gray-300">
                <span className="text-sm text-purple-700">
                  Welcome, <span className="font-semibold text-purple-700">{user.username}</span>
                </span>
                <button
                  onClick={onLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-pink-200 text-pink-700 rounded-xl hover:bg-pink-300 transition font-medium"
                >
                  <LogOut size={18} className="text-pink-700" /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white shadow-2xl rounded-2xl p-6 border border-purple-200">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}