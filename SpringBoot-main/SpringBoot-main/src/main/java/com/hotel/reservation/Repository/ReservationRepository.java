package com.hotel.reservation.Repository;

import java.sql.Date;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import com.hotel.reservation.Model.Reservation;
import com.hotel.reservation.ReservationDto.DiscoourCourReservation;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    List<Reservation> findByChambreId(Long chambreId);

    List<Reservation> findByClientEmail(String clientEmail);

    List<Reservation> findByDateArriveeBetween(Date start, Date end);

    List<Reservation> findByStatut(boolean statut);

    // Si tu veux calculer le total des prix par statut (en cours / terminé)
    @Query("SELECT SUM(r.prixTotal) FROM Reservation r WHERE r.statut = ?1")
    Double sumPrixTotalByStatut(boolean statut);



    @Query("SELECT new com.hotel.reservation.ReservationDto.DiscoourCourReservation(" +
       "SUM(CASE WHEN r.statut = false THEN 1 ELSE 0 END), " +
       "SUM(CASE WHEN r.statut = true  THEN 1 ELSE 0 END)) " +
       "FROM Reservation r")
    List<DiscoourCourReservation> calculeNbreTotalResCouTerminer();

}
