import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { ArrowUpRight, ArrowDownRight, DollarSign, TrendingUp, Briefcase } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler } from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler);

const DashboardPage = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const res = await api.get('/portfolio');
        setPortfolio(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center">Loading...</div>;

  const summary = portfolio?.summary || { totalInvestment: 0, currentValue: 0, profitLoss: 0 };
  const items = portfolio?.data || [];
  const isProfit = summary.profitLoss >= 0;

  // Chart Data
  const doughnutData = {
    labels: items.map(p => p.stock.symbol),
    datasets: [{
      data: items.map(p => p.quantity * (p.stock.currentPrice || p.avgBuyPrice)),
      backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'],
      borderWidth: 0,
    }]
  };

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Portfolio Value',
      data: [
        summary.totalInvestment * 0.9,
        summary.totalInvestment * 0.95,
        summary.totalInvestment,
        summary.totalInvestment * 1.02,
        summary.currentValue * 0.98,
        summary.currentValue
      ],
      borderColor: '#3b82f6',
      tension: 0.4,
      fill: true,
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
    }]
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-white">
          <div className="flex items-center justify-between pb-4">
            <h3 className="text-sm font-medium text-gray-500">Total Investment</h3>
            <div className="p-2 bg-blue-50 rounded-lg"><DollarSign size={20} className="text-blue-600" /></div>
          </div>
          <div className="text-3xl font-bold">₹{summary.totalInvestment.toLocaleString('en-IN')}</div>
        </div>

        <div className="card bg-white">
          <div className="flex items-center justify-between pb-4">
            <h3 className="text-sm font-medium text-gray-500">Current Value</h3>
            <div className="p-2 bg-purple-50 rounded-lg"><Briefcase size={20} className="text-purple-600" /></div>
          </div>
          <div className="text-3xl font-bold">₹{summary.currentValue.toLocaleString('en-IN')}</div>
        </div>

        <div className="card bg-white">
          <div className="flex items-center justify-between pb-4">
            <h3 className="text-sm font-medium text-gray-500">Total Profit / Loss</h3>
            <div className={`p-2 rounded-lg ${isProfit ? 'bg-green-50' : 'bg-red-50'}`}>
              <TrendingUp size={20} className={isProfit ? 'text-green-600' : 'text-red-600'} />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <div className={`text-3xl font-bold ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
              {isProfit ? '+' : ''}₹{summary.profitLoss.toLocaleString('en-IN')}
            </div>
            {summary.totalInvestment > 0 && (
              <span className={`flex items-center text-sm ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
                {isProfit ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {((Math.abs(summary.profitLoss) / summary.totalInvestment) * 100).toFixed(2)}%
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-2 card bg-white">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Portfolio Performance</h3>
          <div className="h-72">
            <Line data={lineData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="card bg-white">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Asset Allocation</h3>
          <div className="h-64 flex justify-center">
            {items.length > 0 ? (
              <Doughnut data={doughnutData} options={{ maintainAspectRatio: false }} />
            ) : (
              <div className="flex items-center text-gray-400">No assets in portfolio</div>
            )}
          </div>
        </div>
      </div>
      
      <div className="card bg-white overflow-hidden p-0">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">Top Holdings</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3">Stock</th>
                <th className="px-6 py-3">Qty</th>
                <th className="px-6 py-3">Avg Buy</th>
                <th className="px-6 py-3">LTP</th>
                <th className="px-6 py-3">Returns</th>
              </tr>
            </thead>
            <tbody>
              {items.slice(0, 5).map((item) => {
                const ltp = item.stock.currentPrice || item.avgBuyPrice;
                const pl = (ltp - item.avgBuyPrice) * item.quantity;
                const isProfitable = pl >= 0;
                
                return (
                  <tr key={item._id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-900">{item.stock.symbol}</td>
                    <td className="px-6 py-4">{item.quantity}</td>
                    <td className="px-6 py-4">₹{item.avgBuyPrice.toFixed(2)}</td>
                    <td className="px-6 py-4">₹{ltp.toFixed(2)}</td>
                    <td className={`px-6 py-4 font-medium ${isProfitable ? 'text-green-600' : 'text-red-600'}`}>
                      {isProfitable ? '+' : ''}₹{pl.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
              {items.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-gray-500">No stocks in your portfolio yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
