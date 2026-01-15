import { Users, Building2, DollarSign, BarChart3 } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navigation({ currentPage, setCurrentPage }: NavigationProps) {
  const navItems = [
    { id: 'employee', label: 'Employee', icon: Users },
    { id: 'department', label: 'Department', icon: Building2 },
    { id: 'salary', label: 'Salary', icon: DollarSign },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-1 md:gap-2">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setCurrentPage(id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
            currentPage === id
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Icon size={18} />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
