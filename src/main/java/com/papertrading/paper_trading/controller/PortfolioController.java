package com.papertrading.paper_trading.controller;

import com.papertrading.paper_trading.model.Trade;
import com.papertrading.paper_trading.model.User;
import com.papertrading.paper_trading.repository.TradeRepository;
import com.papertrading.paper_trading.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api")
public class PortfolioController {

    private final UserRepository userRepo;
    private final TradeRepository tradeRepo;

    public PortfolioController(UserRepository userRepo, TradeRepository tradeRepo) {
        this.userRepo = userRepo;
        this.tradeRepo = tradeRepo;
    }

    @GetMapping("/portfolio")
    public List<Trade> getPortfolio(Principal principal) {
        User user = userRepo.findByUsername(principal.getName()).orElseThrow();
        return tradeRepo.findByUserId(user.getId());
    }
}