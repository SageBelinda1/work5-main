import { useState, useEffect } from 'react';
import { Download, Printer } from 'lucide-react';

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

interface PayrollReport {
  salaryId: number;
  employeeNumber: number;
  firstName: string;
  lastName: string;
  position: string;
  department: string;
  grossSalary: number;
  totalDeduction: number;
  netSalary: number;
  month: string;
}

export default function ReportsPage() {
  const [salaries, setSalaries] = useState<Salary[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>('');
  const [payrollData, setPayrollData] = useState<PayrollReport[]>([]);

  useEffect(() => {
    const storedSalaries = localStorage.getItem('salaries');
    if (storedSalaries) {
      setSalaries(JSON.parse(storedSalaries));
    }

    const storedEmployees = localStorage.getItem('employees');
    if (storedEmployees) {
      setEmployees(JSON.parse(storedEmployees));
    }

    const today = new Date();
    const currentMonth = today.toISOString().substring(0, 7);
    setSelectedMonth(currentMonth);
  }, []);

  useEffect(() => {
    if (!selectedMonth) return;

    const filtered = salaries
      .filter(s => s.month === selectedMonth)
      .map(salary => {
        const emp = employees.find(e => e.employeeNumber === salary.employeeNumber);
        return {
          salaryId: salary.salaryId,
          employeeNumber: salary.employeeNumber,
          firstName: emp?.firstName || 'Unknown',
          lastName: emp?.lastName || '',
          position: emp?.position || 'N/A',
          department: emp?.departmentCode || 'N/A',
          grossSalary: salary.grossSalary,
          totalDeduction: salary.totalDeduction,
          netSalary: salary.netSalary,
          month: salary.month,
        };
      });

    setPayrollData(filtered);
  }, [selectedMonth, salaries, employees]);

  const getTotalGross = () => payrollData.reduce((sum, p) => sum + p.grossSalary, 0);
  const getTotalDeduction = () => payrollData.reduce((sum, p) => sum + p.totalDeduction, 0);
  const getTotalNet = () => payrollData.reduce((sum, p) => sum + p.netSalary, 0);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCSV = () => {
    if (payrollData.length === 0) {
      alert('No data to download');
      return;
    }

    const headers = ['Employee ID', 'First Name', 'Last Name', 'Position', 'Department', 'Gross Salary', 'Deduction', 'Net Salary'];
    const rows = payrollData.map(p => [
      p.employeeNumber,
      p.firstName,
      p.lastName,
      p.position,
      p.department,
      p.grossSalary,
      p.totalDeduction,
      p.netSalary,
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(',')),
      '',
      `Total Gross Salary,,,,,${getTotalGross()},`,
      `Total Deduction,,,,,${getTotalDeduction()},`,
      `Total Net Salary,,,,,${getTotalNet()},`,
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `Payroll_${selectedMonth}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getUniqueMonths = () => {
    return [...new Set(salaries.map(s => s.month))].sort().reverse();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-3xl font-bold text-gray-900">Monthly Payroll Reports</h2>
        <div className="flex gap-3 w-full md:w-auto">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
          >
            <Printer size={18} />
            Print
          </button>
          <button
            onClick={handleDownloadCSV}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">Select Month</label>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">-- Select Month --</option>
          {getUniqueMonths().map(month => (
            <option key={month} value={month}>
              {new Date(month + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
            </option>
          ))}
        </select>
      </div>

      {selectedMonth && payrollData.length > 0 && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden print:shadow-none">
          <div className="p-6 border-b print:p-0 print:border-0">
            <h3 className="text-lg font-semibold text-gray-900">
              Payroll Report for {new Date(selectedMonth + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
            </h3>
            <p className="text-sm text-gray-600 mt-1">SmartPark - Employee Payroll Management System</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b print:bg-white print:border-b-2 print:border-black">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Employee ID</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">First Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Last Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Position</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Department</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Net Salary</th>
                </tr>
              </thead>
              <tbody className="divide-y print:divide-black">
                {payrollData.map((record) => (
                  <tr key={record.salaryId} className="hover:bg-gray-50 print:hover:bg-white">
                    <td className="px-6 py-4 text-sm text-gray-900">{record.employeeNumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{record.firstName}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{record.lastName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{record.position}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{record.department}</td>
                    <td className="px-6 py-4 text-sm text-green-600 font-bold text-right">
                      {record.netSalary.toLocaleString()} RWF
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50 border-t-2 print:border-t-2 print:border-black print:bg-white">
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-sm font-semibold text-gray-900 text-right">
                    Total Net Salary:
                  </td>
                  <td className="px-6 py-4 text-sm text-green-600 font-bold text-right">
                    {getTotalNet().toLocaleString()} RWF
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="grid grid-cols-3 gap-4 p-6 bg-gray-50 print:bg-white print:border-t-2 print:border-black print:py-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Total Gross</p>
              <p className="text-xl font-bold text-gray-900">{getTotalGross().toLocaleString()} RWF</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Total Deduction</p>
              <p className="text-xl font-bold text-red-600">{getTotalDeduction().toLocaleString()} RWF</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Total Net</p>
              <p className="text-xl font-bold text-green-600">{getTotalNet().toLocaleString()} RWF</p>
            </div>
          </div>
        </div>
      )}

      {selectedMonth && payrollData.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <p className="text-yellow-800">
            No payroll data available for {new Date(selectedMonth + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
          </p>
        </div>
      )}
    </div>
  );
}
