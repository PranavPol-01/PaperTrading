import { useState, useEffect } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [portfolioData, setPortfolioData] = useState(null);
  const [marketData, setMarketData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch portfolio and market data
      const [portfolioRes, marketRes] = await Promise.all([
        api.get("/portfolio"),
        api.get("/stocks/popular")
      ]);
      
      setPortfolioData(calculatePortfolioSummary(portfolioRes.data));
      setMarketData(marketRes.data.slice(0, 6)); // Show top 6 stocks
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      // Set default values on error
      setPortfolioData({
        totalInvested: 0,
        totalTrades: 0,
        uniqueStocks: 0,
        balance: 100000 // Default balance
      });
    } finally {
      setLoading(false);
    }
  };

  const calculatePortfolioSummary = (trades) => {
    if (!trades || trades.length === 0) {
      return {
        totalInvested: 0,
        totalTrades: 0,
        uniqueStocks: 0,
        balance: 100000 // Default starting balance
      };
    }

    const uniqueSymbols = new Set(trades.map(trade => trade.symbol));
    const totalInvested = trades.reduce((sum, trade) => sum + (trade.price * trade.quantity), 0);
    
    return {
      totalInvested,
      totalTrades: trades.length,
      uniqueStocks: uniqueSymbols.size,
      balance: 100000 - totalInvested // Assuming starting balance of 100k
    };
  };

  const formatPrice = (price) => {
    return `$${price?.toFixed(2) || '0.00'}`;
  };

  const formatChange = (change, changePercent) => {
    const isPositive = change >= 0;
    const prefix = isPositive ? '+' : '';
    return (
      <span className={isPositive ? 'text-green-600' : 'text-red-600'}>
        {prefix}{change?.toFixed(2)} ({prefix}{changePercent?.toFixed(2)}%)
      </span>
    );
  };

  if (loading) {
    return (
      <div className="p-6 bg-slate-100 min-h-screen">
        <div className="text-center py-10">
          <p className="text-xl">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-slate-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex gap-4">
          <Link 
            to="/trade"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Trade Now
          </Link>
          <Link 
            to="/portfolio"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            View Portfolio
          </Link>
        </div>
      </div>

      {/* Portfolio Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm font-medium">Available Balance</p>
          <h3 className="text-3xl font-bold text-blue-600">{formatPrice(portfolioData?.balance)}</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm font-medium">Total Invested</p>
          <h3 className="text-3xl font-bold text-green-600">{formatPrice(portfolioData?.totalInvested)}</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm font-medium">Total Trades</p>
          <h3 className="text-3xl font-bold text-purple-600">{portfolioData?.totalTrades || 0}</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm font-medium">Unique Stocks</p>
          <h3 className="text-3xl font-bold text-orange-600">{portfolioData?.uniqueStocks || 0}</h3>
        </div>
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Stocks */}
        <div className="bg-white rounded-xl shadow">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Market Overview</h2>
            <p className="text-gray-600">Popular stocks with live prices</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {marketData.map((stock, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                  <div>
                    <h4 className="font-bold text-lg">{stock.symbol}</h4>
                    <p className="text-2xl font-semibold">{formatPrice(stock.price)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{formatChange(stock.change, stock.changePercent)}</p>
                    <p className="text-xs text-gray-500">Prev: {formatPrice(stock.previousClose)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <Link 
                to="/trade"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                View All Stocks →
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Actions & Performance */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 gap-4">
              <Link 
                to="/trade"
                className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">$</span>
                </div>
                <div>
                  <h3 className="font-semibold">Buy Stocks</h3>
                  <p className="text-sm text-gray-600">Start trading with live market prices</p>
                </div>
              </Link>
              
              <Link 
                to="/portfolio"
                className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
              >
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">📊</span>
                </div>
                <div>
                  <h3 className="font-semibold">View Portfolio</h3>
                  <p className="text-sm text-gray-600">Check your holdings and performance</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Account Status */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Account Status</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Portfolio Value</span>
                <span className="font-semibold">{formatPrice(portfolioData?.totalInvested)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cash Balance</span>
                <span className="font-semibold text-green-600">{formatPrice(portfolioData?.balance)}</span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className="font-semibold">Total Value</span>
                <span className="font-bold text-xl">
                  {formatPrice((portfolioData?.totalInvested || 0) + (portfolioData?.balance || 0))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
