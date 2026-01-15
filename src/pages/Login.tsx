import { useState } from 'react';
import { Lock, User } from 'lucide-react';

interface LoginProps {
  onLogin: (username: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (username === 'admin' && password === 'admin123') {
      onLogin(username);
    } else {
      setError('Invalid credentials. Try admin/admin123');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-300 via-pink-100 to-purple-200 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-purple-200">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-purple-700 p-4 rounded-full shadow-lg">
                <Lock className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-extrabold text-purple-700">SmartPark EPMS</h1>
            <p className="text-purple-600 text-sm mt-2">Employee Payroll Management System</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-purple-700 mb-2">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 w-5 h-5 text-purple-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full pl-10 pr-4 py-3 border border-purple-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent shadow-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-purple-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-4 py-3 border border-purple-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent shadow-sm"
                />
              </div>
            </div>

            {error && (
              <div className="bg-pink-100 border border-pink-300 text-pink-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-pink-400 hover:bg-pink-500 text-white font-semibold py-3 rounded-xl transition duration-200 transform hover:scale-105 shadow-lg"
            >
              Login
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-purple-200">
            <p className="text-center text-sm text-purple-600">Demo Credentials:</p>
            <p className="text-center text-xs text-purple-500 mt-2">Username: <span className="font-mono bg-purple-100 px-2 py-1 rounded">admin</span></p>
            <p className="text-center text-xs text-purple-500">Password: <span className="font-mono bg-purple-100 px-2 py-1 rounded">admin123</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}