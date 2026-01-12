package com.papertrading.paper_trading.controller;

import com.papertrading.paper_trading.service.StockPriceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/stocks")
public class StockController {
    
    private final StockPriceService stockPriceService;
    
    public StockController(StockPriceService stockPriceService) {
        this.stockPriceService = stockPriceService;
    }
    
    @GetMapping("/{symbol}")
    public Map<String, Object> getStockPrice(@PathVariable String symbol) {
        return stockPriceService.getStockData(symbol);
    }
    
    @GetMapping("/popular")
    public List<Map<String, Object>> getPopularStocks() {
        List<String> popularSymbols = List.of("AAPL", "GOOGL", "MSFT", "AMZN", "TSLA", "META", "NFLX", "NVDA");
        
        return popularSymbols.stream()
                .map(stockPriceService::getStockData)
                .toList();
    }
    
    @GetMapping("/quote/{symbol}")
    public Map<String, Object> getQuote(@PathVariable String symbol) {
        return Map.of(
            "symbol", symbol.toUpperCase(),
            "price", stockPriceService.getStockPrice(symbol),
            "timestamp", System.currentTimeMillis()
        );
    }
}