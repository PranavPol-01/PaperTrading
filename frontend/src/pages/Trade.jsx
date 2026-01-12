import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Trade() {
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [popularStocks, setPopularStocks] = useState([]);
  const [searchMode, setSearchMode] = useState(true);

  useEffect(() => {
    fetchPopularStocks();
  }, []);

  const fetchPopularStocks = async () => {
    try {
      const response = await api.get("/stocks/popular");
      setPopularStocks(response.data);
    } catch (error) {
      console.error("Error fetching popular stocks:", error);
    }
  };

  const fetchStockData = async (stockSymbol) => {
    if (!stockSymbol) return;
    
    setLoading(true);
    try {
      const response = await api.get(`/stocks/${stockSymbol}`);
      setStockData(response.data);
      setSymbol(stockSymbol);
      setSearchMode(false);
    } catch (error) {
      console.error("Error fetching stock data:", error);
      alert("Stock not found");
    }
    setLoading(false);
  };

  const buyStock = async () => {
    if (!symbol || !quantity) {
      alert("Please enter symbol and quantity");
      return;
    }

    try {
      const response = await api.post("/trades/buy", { 
        symbol: symbol.toUpperCase(), 
        quantity: parseInt(quantity) 
      });
      alert(`Trade Successful! Bought ${quantity} shares of ${symbol.toUpperCase()} at $${response.data.price}`);
      setQuantity("");
      // Refresh stock data after trade
      fetchStockData(symbol);
    } catch (error) {
      console.error("Trade error:", error);
      alert("Trade failed: " + (error.response?.data?.message || error.message));
    }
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

  if (searchMode) {
    return (
      <div className="min-h-screen bg-slate-100 p-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Stock Trading</h1>
          
          {/* Search Section */}
          <div className="bg-white p-6 rounded-xl shadow mb-6">
            <h2 className="text-xl font-bold mb-4">Search Stock</h2>
            <div className="flex gap-4">
              <input
                className="flex-1 p-3 border rounded-lg"
                placeholder="Enter stock symbol (e.g., AAPL, GOOGL, MSFT)"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                onKeyPress={(e) => e.key === 'Enter' && fetchStockData(symbol)}
              />
              <button
                onClick={() => fetchStockData(symbol)}
                disabled={loading || !symbol}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
              >
                {loading ? "Loading..." : "Search"}
              </button>
            </div>
          </div>

          {/* Popular Stocks */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">Popular Stocks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {popularStocks.map((stock) => (
                <div
                  key={stock.symbol}
                  className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                  onClick={() => fetchStockData(stock.symbol)}
                >
                  <h3 className="font-bold text-lg">{stock.symbol}</h3>
                  <p className="text-2xl font-semibold">{formatPrice(stock.price)}</p>
                  <p className="text-sm">{formatChange(stock.change, stock.changePercent)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => setSearchMode(true)}
          className="mb-4 text-blue-600 hover:text-blue-800"
        >
          ← Back to Search
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Stock Info */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h1 className="text-3xl font-bold mb-2">{stockData?.symbol}</h1>
            <p className="text-4xl font-bold mb-2">{formatPrice(stockData?.price)}</p>
            <p className="text-lg mb-4">{formatChange(stockData?.change, stockData?.changePercent)}</p>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Previous Close</p>
                <p className="font-semibold">{formatPrice(stockData?.previousClose)}</p>
              </div>
              <div>
                <p className="text-gray-600">Last Updated</p>
                <p className="font-semibold">{new Date(stockData?.timestamp).toLocaleTimeString()}</p>
              </div>
            </div>

            {/* Simple Price Chart Visualization */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">Price Trend</h3>
              <div className="h-20 bg-gray-100 rounded-lg flex items-end justify-between p-2">
                {[...Array(20)].map((_, i) => {
                  const height = 20 + Math.random() * 60;
                  const isGreen = Math.random() > 0.5;
                  return (
                    <div
                      key={i}
                      className={`w-2 ${isGreen ? 'bg-green-500' : 'bg-red-500'} rounded-t`}
                      style={{ height: `${height}%` }}
                    />
                  );
                })}
              </div>
              <p className="text-xs text-gray-500 mt-1">Mock price trend visualization</p>
            </div>
          </div>

          {/* Trading Panel */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-4">Buy {stockData?.symbol}</h2>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                className="w-full p-3 border rounded-lg"
                placeholder="Enter number of shares"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min="1"
              />
            </div>

            {quantity && stockData && (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between">
                  <span>Shares:</span>
                  <span>{quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span>Price per share:</span>
                  <span>{formatPrice(stockData.price)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                  <span>Total Cost:</span>
                  <span>{formatPrice(stockData.price * quantity)}</span>
                </div>
              </div>
            )}

            <button
              onClick={buyStock}
              disabled={!quantity || quantity <= 0}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400 font-semibold"
            >
              Buy {quantity || 0} Shares
            </button>

            <button
              onClick={() => fetchStockData(stockData?.symbol)}
              className="w-full mt-3 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Refresh Price
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
