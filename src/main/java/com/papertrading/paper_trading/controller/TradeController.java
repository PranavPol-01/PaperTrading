package com.papertrading.paper_trading.controller;

import com.papertrading.paper_trading.model.Trade;
import com.papertrading.paper_trading.model.User;
import com.papertrading.paper_trading.repository.TradeRepository;
import com.papertrading.paper_trading.repository.UserRepository;
import com.papertrading.paper_trading.service.TradeService;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/trades")
public class TradeController {

    private final TradeService tradeService;
    private final UserRepository userRepo;
    private final TradeRepository tradeRepo;

    public TradeController(TradeService tradeService,
                           UserRepository userRepo,
                           TradeRepository tradeRepo) {
        this.tradeService = tradeService;
        this.userRepo = userRepo;
        this.tradeRepo = tradeRepo;
    }

    @PostMapping("/buy")
    public Trade buy(@RequestBody Map<String, Object> request,
                     Principal principal) {

        String symbol = (String) request.get("symbol");
        int quantity = ((Number) request.get("quantity")).intValue();

        return tradeService.buy(
                principal.getName(),
                symbol,
                quantity);
    }

    @GetMapping("/history")
    public List<Trade> history(Principal principal) {
        User user = userRepo.findByUsername(principal.getName()).orElseThrow();
        return tradeRepo.findByUserId(user.getId());
    }
}
