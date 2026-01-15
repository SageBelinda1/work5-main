import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, X, Check } from 'lucide-react';

interface Salary {
  salaryId: number;
  employeeNumber: number;
  grossSalary: number;
  totalDeduction: number;
  netSalary: number;
  month: string;
}

interface Employee {
  employeeNumber: number;
  firstName: string;
  lastName: string;
  position: string;
  departmentCode: string;
}

const DEDUCTION_RATES: Record<string, number> = {
  'CW': 20000,
  'ST': 5000,
  'MC': 40000,
  'ADMS': 70000,
  
};

export default function SalaryPage() {
  const [salaries, setSalaries] = useState<Salary[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    employeeNumber: '',
    month: '',
  });

  useEffect(() => {
    const storedSalaries = localStorage.getItem('salaries');
    if (storedSalaries) {
      setSalaries(JSON.parse(storedSalaries));
    }

    const storedEmployees = localStorage.getItem('employees');
    if (storedEmployees) {
      setEmployees(JSON.parse(storedEmployees));
    }

    const storedDepartments = localStorage.getItem('departments');
    if (storedDepartments) {
      setDepartments(JSON.parse(storedDepartments));
    }
  }, []);

  const saveSalaries = (data: Salary[]) => {
    setSalaries(data);
    localStorage.setItem('salaries', JSON.stringify(data));
  };

  const getEmployeeDetails = (empNumber: number) => {
    return employees.find(e => e.employeeNumber == empNumber);
  };

  const getDepartmentGrossSalary = (deptCode: string) => {
    const dept = departments.find(d => d.departmentCode === deptCode);
    return dept?.grossSalary || 0;
  };

  const getDepartmentDeduction = (deptCode: string) => {
    return DEDUCTION_RATES[deptCode] || 0;
  };

  const handleAddSalary = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.employeeNumber || !formData.month) {
      alert('Please select employee and month');
      return;
    }

    const emp = getEmployeeDetails(parseInt(formData.employeeNumber));
    if (!emp) {
      alert('Employee not found');
      return;
    }

    const grossSalary = getDepartmentGrossSalary(emp.departmentCode);
    const totalDeduction = getDepartmentDeduction(emp.departmentCode);
    const netSalary = grossSalary - totalDeduction;

    if (editingId) {
      const updated = salaries.map(s =>
        s.salaryId === editingId
          ? {
              ...s,
              employeeNumber: parseInt(formData.employeeNumber),
              grossSalary,
              totalDeduction,
              netSalary,
              month: formData.month,
            }
          : s
      );
      saveSalaries(updated);
      setEditingId(null);
    } else {
      const newSalary: Salary = {
        salaryId: Date.now(),
        employeeNumber: parseInt(formData.employeeNumber),
        grossSalary,
        totalDeduction,
        netSalary,
        month: formData.month,
      };
      saveSalaries([...salaries, newSalary]);
    }

    setFormData({ employeeNumber: '', month: '' });
    setShowForm(false);
  };

  const handleEditSalary = (salary: Salary) => {
    setFormData({
      employeeNumber: salary.employeeNumber.toString(),
      month: salary.month,
    });
    setEditingId(salary.salaryId);
    setShowForm(true);
  };

  const handleDeleteSalary = (salaryId: number) => {
    if (confirm('Are you sure you want to delete this salary record?')) {
      saveSalaries(salaries.filter(s => s.salaryId !== salaryId));
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ employeeNumber: '', month: '' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Salary Management</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            if (showForm) handleCancelEdit();
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          <Plus size={20} />
          {showForm ? 'Cancel' : 'Add Salary'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-900">
              {editingId ? 'Edit Salary Record' : 'Add New Salary Record'}
            </h3>
            <button
              onClick={handleCancelEdit}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleAddSalary} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Employee *</label>
              <select
                required
                value={formData.employeeNumber}
                onChange={(e) => setFormData({ ...formData, employeeNumber: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Employee</option>
                {employees.map((emp) => (
                  <option key={emp.employeeNumber} value={emp.employeeNumber}>
                    {emp.firstName} {emp.lastName} ({emp.employeeNumber})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Month *</label>
              <input
                type="month"
                required
                value={formData.month}
                onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2"
              >
                <Check size={20} />
                {editingId ? 'Update Salary Record' : 'Save Salary Record'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {salaries.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No salary records yet. Click "Add Salary" to create one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Employee</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Position</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Month</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Gross Salary</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Deduction</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Net Salary</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {salaries.map((salary) => {
                  const emp = getEmployeeDetails(salary.employeeNumber);
                  return (
                    <tr key={salary.salaryId} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {emp?.position || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{salary.month}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 text-right font-medium">
                        {salary.grossSalary.toLocaleString()} RWF
                      </td>
                      <td className="px-6 py-4 text-sm text-red-600 text-right font-medium">
                        {salary.totalDeduction.toLocaleString()} RWF
                      </td>
                      <td className="px-6 py-4 text-sm text-green-600 text-right font-bold">
                        {salary.netSalary.toLocaleString()} RWF
                      </td>
                      <td className="px-6 py-4 text-sm space-x-2">
                        <button
                          onClick={() => handleEditSalary(salary)}
                          className="text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                        >
                          <Edit2 size={16} />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteSalary(salary.salaryId)}
                          className="text-red-600 hover:text-red-800 inline-flex items-center gap-1"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
