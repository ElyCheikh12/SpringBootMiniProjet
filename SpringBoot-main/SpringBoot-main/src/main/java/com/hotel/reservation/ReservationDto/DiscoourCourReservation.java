package com.hotel.reservation.ReservationDto;

public class DiscoourCourReservation {

    private Integer totalReservationEnCour;
    private Integer totalReservationTerminer;

    // ✅ This constructor is critical for JPQL to work!
    public DiscoourCourReservation(Number totalReservationEnCour, Number totalReservationTerminer) {
        this.totalReservationEnCour = totalReservationEnCour != null ? totalReservationEnCour.intValue() : 0;
        this.totalReservationTerminer = totalReservationTerminer != null ? totalReservationTerminer.intValue() : 0;
    }

    public Integer getTotalReservationEnCour() {
        return totalReservationEnCour;
    }

    public Integer getTotalReservationTerminer() {
        return totalReservationTerminer;
    }
}
