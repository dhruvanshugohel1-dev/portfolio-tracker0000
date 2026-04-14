import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { Users, Briefcase, Activity, PieChart, ShieldAlert } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/admin/analytics');
        setStats(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Admin Oversight</h1>
      </div>

      <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-start gap-4">
        <ShieldAlert className="text-red-600 mt-1" size={24} />
        <div>
          <h3 className="text-red-800 font-semibold text-lg">Elevated Access Privileges</h3>
          <p className="text-red-600 text-sm">You are viewing this data with administrative privileges. Any changes made here are permanent and affect all system users.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        <StatCard title="Total Users" value={stats?.totalUsers || 0} icon={<Users size={24} className="text-blue-600" />} bg="bg-blue-50" />
        <StatCard title="Active Portfolios" value={stats?.totalPortfolios || 0} icon={<Briefcase size={24} className="text-purple-600" />} bg="bg-purple-50" />
        <StatCard title="Total Transactions" value={stats?.totalTransactions || 0} icon={<Activity size={24} className="text-green-600" />} bg="bg-green-50" />
        <StatCard title="Listed Stocks" value={stats?.totalStocks || 0} icon={<PieChart size={24} className="text-orange-600" />} bg="bg-orange-50" />
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, bg }) => (
  <div className="card flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
    <div className={`p-4 rounded-xl ${bg}`}>
      {icon}
    </div>
  </div>
);

export default AdminDashboard;
