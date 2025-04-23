package com.hotel.reservation.Service;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.TimeUnit;

import org.springframework.stereotype.Service;

import com.hotel.reservation.Model.Chambre;
import com.hotel.reservation.Model.Reservation;
import com.hotel.reservation.Repository.ChambreRepository;
import com.hotel.reservation.Repository.ReservationRepository;
import com.hotel.reservation.ReservationDto.DiscoourCourReservation;
import com.hotel.reservation.ReservationDto.ReservationDto;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReservationService {
    private final ReservationRepository reservationRepository;
    private final ChambreRepository chambreRepository;
    
    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }
    
    public Reservation getReservationById(Long id) {
        return reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Réservation non trouvée"));
    }
    
    public Reservation createReservation(ReservationDto reservation) {
        System.out.println(">>> Nouvelle réservation reçue : " + reservation);
    
      
        Chambre chambre = chambreRepository.findByNumero(reservation.getNumero())
        .orElseThrow(() -> new RuntimeException("Chambre non trouvée pour le numéro : " + reservation.getNumero()));
    
    if (chambre == null) {
        throw new RuntimeException("La chambre est introuvable.");
    }
    
        
    
       
   
        if (!chambre.getDisponible()) {
            throw new RuntimeException("La chambre " + chambre.getNumero() + " n'est pas disponible.");
        }
    
        if (reservation.getDateArrivee().after(reservation.getDateDepart())) {
            throw new RuntimeException("La date d'arrivée doit être avant la date de départ.");
        }
    
      
        long diffInMillies = Math.abs(reservation.getDateDepart().getTime() - reservation.getDateArrivee().getTime());
        long diffInDays = TimeUnit.DAYS.convert(diffInMillies, TimeUnit.MILLISECONDS);
        double prixTotal = diffInDays * chambre.getPrixParNuit();
    
        // Mise à jour de la disponibilité de la chambre
        chambre.setDisponible(false);
        chambreRepository.save(chambre);
    
        // Création de l'objet Reservation
        Reservation reser = new Reservation(
            reservation.getClientNom(),
            reservation.getClientEmail(),
            reservation.getDateDepart(),
            reservation.getDateArrivee(),
            prixTotal,
            chambre
        );
    
        // Sauvegarde dans la base
        return reservationRepository.save(reser);
    }

    public String destroyReservation(Long id) {
        // Retrieve reservation by ID
        Optional<Reservation> res = reservationRepository.findById(id);
    
        // Check if the reservation exists
        if (res.isPresent()) {
            Reservation reservation = res.get();
            
            // Assuming that the reservation has a reference to the Chambre, use it.
            Optional<Chambre> ch = chambreRepository.findById(reservation.getChambre().getId());
            
            // Check if the room exists
            if (ch.isPresent()) {
                Chambre chambre = ch.get();
                
                // If the room was not already available, set it as available
                if (!chambre.getDisponible()) {  // Use getDisponible() instead of isDisponible()
                    chambre.setDisponible(true);  // Update the availability of the room
                     chambreRepository.save(chambre); 
                     // Save the updated room
                     reservation.setStatut(true);
                   reservationRepository.save(reservation);
                return "Reservation has been successfully closed.";
                }
    
                // Set the reservation status to "closed"
                
    
                // Return a success message
                return "Reservation has been successfully closed, and the room is now available.   " + chambre.getDisponible();
                
            } else {
                // Return a message if the room is not found
                return "Error: Associated room not found.";
            }
        }
    
        // If reservation is not found, return an error message
        return "Error: Reservation not found.";
    }
    
    
    
    
    public Reservation updateReservation(Long id, Reservation reservationDetails) {
        Reservation reservation = getReservationById(id);
        reservation.setClientNom(reservationDetails.getClientNom());
        reservation.setClientEmail(reservationDetails.getClientEmail());
        reservation.setDateArrivee(reservationDetails.getDateArrivee());
        reservation.setDateDepart(reservationDetails.getDateDepart());
        return reservationRepository.save(reservation);
    }
    
    public void deleteReservation(Long id) {
        Reservation reservation = getReservationById(id);
        
        // Libérer la chambre
        Chambre chambre = reservation.getChambre();
        chambre.setDisponible(true);
        chambreRepository.save(chambre);
        
        reservationRepository.deleteById(id);
    }
    
    public List<Reservation> getReservationsByClientEmail(String email) {
        return reservationRepository.findByClientEmail(email);
    }


    public List<Reservation> getReservationsEnCours() {
        return reservationRepository.findByStatut(false);
    }
    
    public List<Reservation> getReservationsTerminees() {
        return reservationRepository.findByStatut(true);
    }
    
    public Double getPrixTotalReservationsEnCours() {
        return reservationRepository.sumPrixTotalByStatut(true);
    }
    
    public Double getPrixTotalReservationsTerminees() {
        return reservationRepository.sumPrixTotalByStatut(false);
    }

    public List<DiscoourCourReservation> countRerservationCoourDoscour() {
        List<DiscoourCourReservation> d = reservationRepository.calculeNbreTotalResCouTerminer();
        return d;
    }
    
}
