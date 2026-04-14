import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { ArrowDownRight, ArrowUpRight, Clock } from 'lucide-react';

const TransactionHistoryPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTx = async () => {
      try {
        const res = await api.get('/transactions');
        setTransactions(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTx();
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center text-gray-500">Loading History...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Transaction History</h1>
      </div>

      <div className="card p-0 overflow-hidden bg-white shadow-sm border border-gray-200 block">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 whitespace-nowrap">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold tracking-wider">Date</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Stock</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Type</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Qty</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Exec Price</th>
                <th className="px-6 py-4 font-semibold tracking-wider text-right">Total Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {transactions.map((tx) => (
                <tr key={tx._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-gray-400" />
                      <span>{new Date(tx.createdAt).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{tx.stock?.symbol || 'Unknown'}</div>
                    <div className="text-xs text-gray-500">{tx.stock?.name || ''}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${tx.type === 'BUY' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">{tx.quantity}</td>
                  <td className="px-6 py-4">₹{tx.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  <td className={`px-6 py-4 font-bold text-right ${tx.type === 'BUY' ? 'text-gray-900' : 'text-green-600'}`}>
                    {tx.type === 'BUY' ? '-' : '+'}₹{tx.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                    <div className="max-w-xs mx-auto">
                      <div className="bg-gray-50 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                        <ArrowDownRight className="text-gray-400" />
                      </div>
                      <p>You haven't made any transactions yet.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistoryPage;
