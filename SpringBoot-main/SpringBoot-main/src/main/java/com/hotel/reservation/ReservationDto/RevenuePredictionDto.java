package com.hotel.reservation.ReservationDto;

import java.util.Date;

public class RevenuePredictionDto {
    private Date date;
    private double predictedRevenue;
    
    public RevenuePredictionDto(Date date, double predictedRevenue) {
        this.date = date;
        this.predictedRevenue = predictedRevenue;
    }
    
    // Getters and setters
    public Date getDate() { return date; }
    public void setDate(Date date) { this.date = date; }
    public double getPredictedRevenue() { return predictedRevenue; }
    public void setPredictedRevenue(double predictedRevenue) { 
        this.predictedRevenue = predictedRevenue; 
    }
}