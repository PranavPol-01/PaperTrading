package com.papertrading.paper_trading.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.Map;
import java.util.Random;

@Service  
public class StockPriceService {
    
    private final RestTemplate restTemplate = new RestTemplate();
    
    // For demo purposes, we'll use mock prices with some variation
    // In production,  integrate with APIs like Alpha Vantage, IEX Cloud, or Yahoo Finance
    public double getStockPrice(String symbol) {
        try {
            // Mock price for demo - in production  call real API
            return getMockPrice(symbol);
        } catch (Exception e) {
            // Fallback to mock price if API fails
            return getMockPrice(symbol);
        }
    }
    
    private double getMockPrice(String symbol) {
        Random random = new Random();
        
        // Base prices for common stocks
        Map<String, Double> basePrices = Map.of(
            "AAPL", 175.0,
            "GOOGL", 140.0,
            "MSFT", 380.0,
            "AMZN", 150.0,
            "TSLA", 250.0,
            "META", 320.0,
            "NFLX", 450.0,
            "NVDA", 220.0
        );
        
        double basePrice = basePrices.getOrDefault(symbol.toUpperCase(), 100.0);
        
        // Add random fluctuation between -5% to +5%
        double fluctuation = (random.nextDouble() - 0.5) * 0.1; // -5% to +5%
        return Math.round((basePrice + (basePrice * fluctuation)) * 100.0) / 100.0;
    }
    
    public Map<String, Object> getStockData(String symbol) {
        double currentPrice = getStockPrice(symbol);
        double previousClose = currentPrice * (0.95 + (Math.random() * 0.1)); // Mock previous close
        double change = currentPrice - previousClose;
        double changePercent = (change / previousClose) * 100;
        
        return Map.of(
            "symbol", symbol.toUpperCase(),
            "price", currentPrice,
            "previousClose", Math.round(previousClose * 100.0) / 100.0,
            "change", Math.round(change * 100.0) / 100.0,
            "changePercent", Math.round(changePercent * 100.0) / 100.0,
            "timestamp", System.currentTimeMillis()
        );
    }
}