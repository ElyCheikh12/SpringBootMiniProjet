package com.hotel.reservation.config;

import com.hotel.reservation.Service.RevenueService;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;

@Configuration
@EnableScheduling
public class SchedulingConfig {
    private final RevenueService revenueService;

    public SchedulingConfig(RevenueService revenueService) {
        this.revenueService = revenueService;
    }

    @Scheduled(cron = "0 0 0 * * ?") // Runs at midnight every day
    public void scheduleDailyRevenueCalculation() {
        revenueService.generateDailyRevenueRecords();
    }
}