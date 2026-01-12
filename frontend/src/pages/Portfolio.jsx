import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Portfolio() {
  const [trades, setTrades] = useState([]);
  const [portfolioSummary, setPortfolioSummary] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    try {
      setLoading(true);
      const response = await api.get("/portfolio");
      setTrades(response.data);
      
      // Calculate portfolio summary
      const summary = calculatePortfolioSummary(response.data);
      setPortfolioSummary(summary);
    } catch (error) {
      console.error("Error fetching portfolio:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculatePortfolioSummary = (trades) => {
    const holdings = {};
    let totalInvested = 0;

    // Group trades by symbol
    trades.forEach(trade => {
      if (!holdings[trade.symbol]) {
        holdings[trade.symbol] = {
          symbol: trade.symbol,
          totalShares: 0,
          totalCost: 0,
          avgPrice: 0,
          trades: []
        };
      }
      
      holdings[trade.symbol].totalShares += trade.quantity;
      holdings[trade.symbol].totalCost += (trade.price * trade.quantity);
      holdings[trade.symbol].trades.push(trade);
      totalInvested += (trade.price * trade.quantity);
    });

    // Calculate average prices
    Object.values(holdings).forEach(holding => {
      holding.avgPrice = holding.totalCost / holding.totalShares;
    });

    return {
      holdings: Object.values(holdings),
      totalInvested,
      totalTrades: trades.length
    };
  };

  const formatPrice = (price) => {
    return `$${price?.toFixed(2) || '0.00'}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString() + ' ' + 
           new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <div className="p-6 bg-slate-100 min-h-screen">
        <div className="text-center py-10">
          <p className="text-xl">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-slate-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Portfolio</h1>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-600">Total Invested</h3>
          <p className="text-3xl font-bold text-blue-600">{formatPrice(portfolioSummary.totalInvested)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-600">Total Holdings</h3>
          <p className="text-3xl font-bold text-green-600">{portfolioSummary.holdings?.length || 0}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-600">Total Trades</h3>
          <p className="text-3xl font-bold text-purple-600">{portfolioSummary.totalTrades}</p>
        </div>
      </div>

      {/* Holdings Summary */}
      {portfolioSummary.holdings && portfolioSummary.holdings.length > 0 && (
        <div className="bg-white rounded-xl shadow mb-6">
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Holdings</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-200">
                <tr>
                  <th className="p-4 text-left font-semibold">Symbol</th>
                  <th className="p-4 text-left font-semibold">Shares</th>
                  <th className="p-4 text-left font-semibold">Avg Price</th>
                  <th className="p-4 text-left font-semibold">Total Cost</th>
                </tr>
              </thead>
              <tbody>
                {portfolioSummary.holdings.map((holding, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-4">
                      <span className="font-semibold text-lg">{holding.symbol}</span>
                    </td>
                    <td className="p-4">{holding.totalShares}</td>
                    <td className="p-4">{formatPrice(holding.avgPrice)}</td>
                    <td className="p-4 font-semibold">{formatPrice(holding.totalCost)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recent Trades */}
      <div className="bg-white rounded-xl shadow">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Recent Trades</h2>
        </div>
        
        {trades.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <p>No trades yet. Start trading to build your portfolio!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-200">
                <tr>
                  <th className="p-4 text-left font-semibold">Date & Time</th>
                  <th className="p-4 text-left font-semibold">Symbol</th>
                  <th className="p-4 text-left font-semibold">Type</th>
                  <th className="p-4 text-left font-semibold">Quantity</th>
                  <th className="p-4 text-left font-semibold">Price</th>
                  <th className="p-4 text-left font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {trades.slice().reverse().map((trade, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-4 text-sm">{formatDate(trade.tradeTime)}</td>
                    <td className="p-4">
                      <span className="font-semibold">{trade.symbol}</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        trade.type === 'BUY' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {trade.type}
                      </span>
                    </td>
                    <td className="p-4">{trade.quantity}</td>
                    <td className="p-4">{formatPrice(trade.price)}</td>
                    <td className="p-4 font-semibold">{formatPrice(trade.price * trade.quantity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
