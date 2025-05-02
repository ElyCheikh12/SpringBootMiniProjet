package com.hotel.reservation.Controller;

import com.hotel.reservation.Model.DailyRevenue;
import com.hotel.reservation.ReservationDto.RevenuePredictionDto;
import com.hotel.reservation.Repository.DailyRevenueRepository;
import com.hotel.reservation.Service.RevenuePredictionService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

@RestController
@RequestMapping("/api/revenue")
public class RevenueController {
    
    private final DailyRevenueRepository dailyRevenueRepository;
    private final RevenuePredictionService predictionService;

    public RevenueController(DailyRevenueRepository dailyRevenueRepository, 
                           RevenuePredictionService predictionService) {
        this.dailyRevenueRepository = dailyRevenueRepository;
        this.predictionService = predictionService;
    }

    @GetMapping("/history")
    public List<DailyRevenue> getHistoricalRevenue() {
        return dailyRevenueRepository.findAllByOrderByDateAsc();
    }

    @GetMapping("/predict")
    public RevenuePredictionDto predictRevenue(
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date date) {
        double prediction = predictionService.predictRevenueForDate(date);
        return new RevenuePredictionDto(date, prediction);
    }
}