import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { Plus, Trash2 } from 'lucide-react';

const PortfolioPage = () => {
  const [portfolio, setPortfolio] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [selectedStock, setSelectedStock] = useState('');
  const [quantity, setQuantity] = useState('');
  const [buyPrice, setBuyPrice] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [portRes, stocksRes] = await Promise.all([
          api.get('/portfolio'),
          api.get('/stocks')
        ]);
        setPortfolio(portRes.data.data);
        setStocks(stocksRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAddStock = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/portfolio', {
        stockId: selectedStock,
        quantity: Number(quantity),
        buyPrice: Number(buyPrice)
      });
      // Naive reload
      window.location.reload();
    } catch (err) {
      alert('Failed to add stock');
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm('Are you sure you want to remove this stock from portfolio?')) return;
    try {
      await api.delete(`/portfolio/${id}`);
      setPortfolio(portfolio.filter(p => p._id !== id));
    } catch (err) {
      alert('Failed to delete stock');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Manage Portfolio</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card h-fit">
          <h3 className="text-lg font-semibold mb-4">Add to Portfolio</h3>
          <form onSubmit={handleAddStock} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Stock</label>
              <select 
                required 
                className="input-field"
                value={selectedStock}
                onChange={(e) => setSelectedStock(e.target.value)}
              >
                <option value="" disabled>-- Select a stock --</option>
                {stocks.map(s => (
                  <option key={s._id} value={s._id}>{s.symbol} - {s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
              <input 
                type="number" 
                required min="1" 
                className="input-field" 
                value={quantity}
                onChange={e => setQuantity(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Average Buy Price</label>
              <input 
                type="number" 
                required min="0" step="0.01" 
                className="input-field" 
                value={buyPrice}
                onChange={e => setBuyPrice(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary w-full flex justify-center items-center gap-2">
              <Plus size={18} /> Add Entry
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 card p-0 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-800">Your Portfolio Assets</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3">Stock</th>
                  <th className="px-6 py-3">Qty</th>
                  <th className="px-6 py-3">Avg Price</th>
                  <th className="px-6 py-3">Total Cost</th>
                  <th className="px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {portfolio.map((item) => (
                  <tr key={item._id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-900">{item.stock?.symbol || 'Unknown'}</td>
                    <td className="px-6 py-4">{item.quantity}</td>
                    <td className="px-6 py-4">₹{item.avgBuyPrice.toFixed(2)}</td>
                    <td className="px-6 py-4">₹{(item.avgBuyPrice * item.quantity).toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleDelete(item._id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {portfolio.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500">Your portfolio is currently empty.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;
