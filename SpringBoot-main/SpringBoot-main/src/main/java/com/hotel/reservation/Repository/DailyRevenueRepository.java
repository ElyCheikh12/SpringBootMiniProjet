package com.hotel.reservation.Repository;

import com.hotel.reservation.Model.DailyRevenue;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Date;
import java.util.List;

public interface DailyRevenueRepository extends JpaRepository<DailyRevenue, Date> {
    List<DailyRevenue> findAllByOrderByDateAsc();
}