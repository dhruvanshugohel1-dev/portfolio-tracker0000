import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { Trash2, AlertCircle, ShieldAlert } from 'lucide-react';

const ManageUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // New user registration state
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
  const [registering, setRegistering] = useState(false);
  const [message, setMessage] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRegisterUser = async (e) => {
    e.preventDefault();
    setRegistering(true);
    setMessage(null);
    try {
      await api.post('/admin/users', formData);
      setMessage({ type: 'success', text: 'User registered successfully!' });
      // "Clear data entry" as requested
      setFormData({ name: '', email: '', password: '', role: 'user' });
      // Refresh the user list to show the new user
      fetchUsers();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to register user' });
    } finally {
      setRegistering(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('WARNING: Deleting a user will permanently remove their portfolio and transaction history. Continue?')) {
      return;
    }
    
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers(users.filter(u => u._id !== id));
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete user');
    }
  };

  if (loading) return <div className="flex h-64 items-center justify-center text-gray-500">Loading User Registry...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
      </div>

      <div className="card p-6 bg-white shadow-sm border border-gray-200">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Register New User</h2>
        {message && (
          <div className={`p-3 rounded-lg mb-4 text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message.text}
          </div>
        )}
        <form onSubmit={handleRegisterUser} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input 
                type="text" 
                className="input-field bg-gray-50 text-sm" 
                required 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                placeholder="Full Name" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                type="email" 
                className="input-field bg-gray-50 text-sm" 
                required 
                value={formData.email} 
                onChange={(e) => setFormData({...formData, email: e.target.value})} 
                placeholder="Email Address" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                className="input-field bg-gray-50 text-sm" 
                required 
                minLength={6}
                value={formData.password} 
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
                placeholder="Min 6 characters" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select 
                className="input-field bg-gray-50 text-sm" 
                value={formData.role} 
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <button 
              type="submit" 
              disabled={registering}
              className="btn-primary"
            >
              {registering ? 'Registering...' : 'Register User'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl flex items-start gap-4">
        <AlertCircle className="text-yellow-600 mt-0.5" size={20} />
        <div className="text-sm text-yellow-800">
          <span className="font-semibold">Administrative Action Warning:</span> Ensure compliance with company policy before modifying user states. Disabling or deleting users is irreversible.
        </div>
      </div>

      <div className="card p-0 overflow-hidden bg-white shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 whitespace-nowrap">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold tracking-wider">User ID</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Name / Email</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Role</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Joined Date</th>
                <th className="px-6 py-4 font-semibold tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-gray-400">{u._id}</td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{u.name}</div>
                    <div className="text-gray-500">{u.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      u.role === 'admin' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {u.role === 'admin' && <ShieldAlert size={12} />}
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleDelete(u._id)}
                      disabled={u.role === 'admin'}
                      className={`p-2 rounded-lg transition-colors ${
                        u.role === 'admin' ? 'text-gray-300 cursor-not-allowed' : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                      }`}
                      title={u.role === 'admin' ? "Cannot delete administrators" : "Delete user"}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageUsersPage;
