import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';

interface Department {
  departmentCode: string;
  departmentName: string;
  grossSalary: number;
}

const DEFAULT_DEPARTMENTS: Department[] = [
  { departmentCode: 'CW', departmentName: 'Carwash', grossSalary: 300000 },
  { departmentCode: 'ST', departmentName: 'Stock', grossSalary: 200000 },
  { departmentCode: 'MC', departmentName: 'Mechanic', grossSalary: 450000 },
  { departmentCode: 'ADMS', departmentName: 'Administration Staff', grossSalary: 600000 },
];

export default function DepartmentPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    departmentCode: '',
    departmentName: '',
    grossSalary: '',
  });

  useEffect(() => {
    const stored = localStorage.getItem('departments');
    if (stored) {
      setDepartments(JSON.parse(stored));
    } else {
      setDepartments(DEFAULT_DEPARTMENTS);
      localStorage.setItem('departments', JSON.stringify(DEFAULT_DEPARTMENTS));
    }
  }, []);

  const saveDepartments = (data: Department[]) => {
    setDepartments(data);
    localStorage.setItem('departments', JSON.stringify(data));
  };

  const handleAddDepartment = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.departmentCode || !formData.departmentName || !formData.grossSalary) {
      alert('Please fill all fields');
      return;
    }

    if (departments.some(d => d.departmentCode === formData.departmentCode)) {
      alert('Department code already exists');
      return;
    }

    const newDepartment: Department = {
      departmentCode: formData.departmentCode,
      departmentName: formData.departmentName,
      grossSalary: parseFloat(formData.grossSalary),
    };

    saveDepartments([...departments, newDepartment]);
    setFormData({
      departmentCode: '',
      departmentName: '',
      grossSalary: '',
    });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Department Management</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          <Plus size={20} />
          Add Department
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Add New Department</h3>
            <button
              onClick={() => setShowForm(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleAddDepartment} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department Code *</label>
              <input
                type="text"
                required
                value={formData.departmentCode}
                onChange={(e) => setFormData({ ...formData, departmentCode: e.target.value.toUpperCase() })}
              maxLength={10}
                placeholder="e.g., CW"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department Name *</label>
              <input
                type="text"
                required
                value={formData.departmentName}
                onChange={(e) => setFormData({ ...formData, departmentName: e.target.value })}
                placeholder="e.g., Carwash"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Gross Salary (RWF) *</label>
              <input
                type="number"
                required
                value={formData.grossSalary}
                onChange={(e) => setFormData({ ...formData, grossSalary: e.target.value })}
                placeholder="e.g., 300000"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Save Department
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {departments.map((dept) => (
          <div key={dept.departmentCode} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-blue-600">{dept.departmentCode}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{dept.departmentName}</h3>
                </div>
                <p className="text-sm text-gray-600">Gross Salary</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-2xl font-bold text-blue-600">{dept.grossSalary.toLocaleString()} RWF</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
