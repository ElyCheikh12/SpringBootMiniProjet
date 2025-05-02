package com.hotel.reservation.Service;

import com.hotel.reservation.Model.DailyRevenue;
import com.hotel.reservation.Model.Reservation;
import com.hotel.reservation.Repository.DailyRevenueRepository;
import com.hotel.reservation.Repository.ReservationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Date;
import java.util.List;

@Service
public class RevenueService {
    private final ReservationRepository reservationRepository;
    private final DailyRevenueRepository dailyRevenueRepository;

    public RevenueService(ReservationRepository reservationRepository, 
                        DailyRevenueRepository dailyRevenueRepository) {
        this.reservationRepository = reservationRepository;
        this.dailyRevenueRepository = dailyRevenueRepository;
    }

    @Transactional
    public void generateDailyRevenueRecords() {
        List<Reservation> completedReservations = reservationRepository.findByStatut(true);
        completedReservations.forEach(this::processReservation);
    }

    private void processReservation(Reservation reservation) {
        long days = (reservation.getDateDepart().getTime() - reservation.getDateArrivee().getTime()) 
                   / (1000 * 60 * 60 * 24);
        if (days == 0) days = 1;
        
        BigDecimal dailyRate = BigDecimal.valueOf(reservation.getPrixTotal())
            .divide(BigDecimal.valueOf(days), 2, RoundingMode.HALF_UP);
        
        Date currentDate = new Date(reservation.getDateArrivee().getTime());
        Date endDate = reservation.getDateDepart();
        
        while (currentDate.before(endDate)) {
            DailyRevenue daily = dailyRevenueRepository.findById(currentDate)
                .orElse(new DailyRevenue(currentDate));
            
            daily.setTotalRevenue(daily.getTotalRevenue().add(dailyRate));
            daily.setRoomsOccupied(daily.getRoomsOccupied() + 1);
            
            dailyRevenueRepository.save(daily);
            
            // Move to next day
            currentDate = new Date(currentDate.getTime() + (1000 * 60 * 60 * 24));
        }
    }
}