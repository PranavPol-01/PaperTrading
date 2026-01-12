package com.papertrading.paper_trading.service;

import com.papertrading.paper_trading.model.Trade;
import com.papertrading.paper_trading.model.User;
import com.papertrading.paper_trading.repository.TradeRepository;
import com.papertrading.paper_trading.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class TradeService {

    private final UserRepository userRepo;
    private final TradeRepository tradeRepo;
    private final StockPriceService stockPriceService;

    public TradeService(UserRepository userRepo,
                        TradeRepository tradeRepo,
                        StockPriceService stockPriceService) {
        this.userRepo = userRepo;
        this.tradeRepo = tradeRepo;
        this.stockPriceService = stockPriceService;
    }

    public Trade buy(String username,
                     String symbol,
                     int quantity) {

        User user = userRepo.findByUsername(username).orElseThrow();

        // Get real-time stock price
        double price = stockPriceService.getStockPrice(symbol);
        double total = price * quantity;

        if (user.getBalance() < total) {
            throw new RuntimeException("Insufficient balance");
        }

        user.setBalance(user.getBalance() - total);
        userRepo.save(user);

        Trade trade = new Trade();
        trade.setUserId(user.getId());
        trade.setSymbol(symbol.toUpperCase());
        trade.setType("BUY");
        trade.setQuantity(quantity);
        trade.setPrice(price);
        trade.setTradeTime(LocalDateTime.now());

        return tradeRepo.save(trade);
    }
}
