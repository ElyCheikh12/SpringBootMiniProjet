package com.hotel.reservation.Model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
// import java.time.LocalDate;
import java.util.Date;

@Entity
@Data
public class DailyRevenue {
    @Id
    @Temporal(TemporalType.DATE)
    private Date date;
    
    private BigDecimal totalRevenue = BigDecimal.ZERO;
    private Integer roomsOccupied = 0;
    
    public DailyRevenue() {}
    
    public DailyRevenue(Date date) {
        this.date = date;
    }
}