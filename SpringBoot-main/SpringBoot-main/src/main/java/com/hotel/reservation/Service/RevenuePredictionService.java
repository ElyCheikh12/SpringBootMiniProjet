package com.hotel.reservation.Service;

import com.hotel.reservation.Model.DailyRevenue;
import com.hotel.reservation.Repository.DailyRevenueRepository;
import org.apache.commons.math3.stat.regression.SimpleRegression;
import org.springframework.stereotype.Service;
import java.util.Date;
import java.util.List;

@Service
public class RevenuePredictionService {
    
    private final DailyRevenueRepository dailyRevenueRepository;

    public RevenuePredictionService(DailyRevenueRepository dailyRevenueRepository) {
        this.dailyRevenueRepository = dailyRevenueRepository;
    }

    public double predictRevenueForDate(Date targetDate) {
        List<DailyRevenue> historicalData = dailyRevenueRepository.findAllByOrderByDateAsc();
        
        if (historicalData.isEmpty()) {
            throw new IllegalStateException("No historical data available");
        }
        
        SimpleRegression regression = new SimpleRegression();
        
        Date firstDate = historicalData.get(0).getDate();
        for (DailyRevenue dr : historicalData) {
            long daysSinceStart = (dr.getDate().getTime() - firstDate.getTime()) 
                               / (1000 * 60 * 60 * 24);
            regression.addData(daysSinceStart, dr.getTotalRevenue().doubleValue());
        }
        
        long targetDays = (targetDate.getTime() - firstDate.getTime()) 
                         / (1000 * 60 * 60 * 24);
        return regression.predict(targetDays);
    }
}