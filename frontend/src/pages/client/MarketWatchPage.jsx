import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { TrendingUp, TrendingDown, Eye, PlusCircle } from 'lucide-react';

const MarketWatchPage = () => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const res = await api.get('/stocks');
        setStocks(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStocks();
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center text-gray-500">Loading Market Data...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Market Watch</h1>
        <div className="relative w-full sm:w-64">
          <input 
            type="text" 
            placeholder="Search symbol..." 
            className="input-field w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {stocks.map((stock) => {
          // Fake some mock variance to make it look alive
          const isUp = Math.random() > 0.5;
          const change = (Math.random() * 5).toFixed(2);
          
          return (
            <div key={stock._id} className="card bg-white hover:shadow-lg transition-shadow border-l-4 border-l-primary-500">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{stock.symbol}</h3>
                  <p className="text-sm text-gray-500 line-clamp-1">{stock.name}</p>
                </div>
                <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-md">
                  {stock.category}
                </span>
              </div>
              
              <div className="flex justify-between items-end mt-4 pt-4 border-t border-gray-50">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Current Price</p>
                  <p className="text-2xl font-bold text-gray-900">₹{stock.currentPrice.toLocaleString('en-IN')}</p>
                </div>
                <div className={`flex flex-col items-end ${isUp ? 'text-green-600' : 'text-red-600'}`}>
                  <div className="flex items-center gap-1 font-semibold">
                    {isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    <span>{isUp ? '+' : '-'}{change}%</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <button className="flex-1 bg-primary-50 text-primary-600 py-2 rounded-lg font-medium hover:bg-primary-100 transition flex justify-center items-center gap-2 text-sm">
                  <Eye size={16} /> View
                </button>
                <button className="flex-1 bg-gray-900 text-white py-2 rounded-lg font-medium hover:bg-gray-800 transition flex justify-center items-center gap-2 text-sm">
                  <PlusCircle size={16} /> Buy
                </button>
              </div>
            </div>
          );
        })}
        {stocks.length === 0 && (
          <div className="col-span-full card text-center py-12 text-gray-500">
            No stocks currently listed in the market database.
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketWatchPage;
