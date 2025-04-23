package com.hotel.reservation.Controller;
import java.util.List;


import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// import com.hotel.reservation.Model.Chambre;
import com.hotel.reservation.Model.Reservation;
import com.hotel.reservation.ReservationDto.DiscoourCourReservation;
// import com.hotel.reservation.ReservationDto.DiscoourCourReservation;
// import com.hotel.reservation.Repository.ChambreRepository;
// import com.hotel.reservation.Repository.ReservationRepository;
import com.hotel.reservation.ReservationDto.ReservationDto;

import lombok.RequiredArgsConstructor;
import com.hotel.reservation.Service.ReservationService;
// import org.springframework.web.bind.annotation.RequestParam;
// import org.springframework.web.bind.annotation.RequestParam;


@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ReservationController {
    private final ReservationService reservationService;
    // private  ChambreRepository chamberRepo;;
    
@GetMapping("/reservations")
public List<Reservation> getAllReservations() {
    return reservationService.getAllReservations();
    }
    
@GetMapping("reservation/{id}")
public Reservation getReservationById(@PathVariable Long id) {
    return reservationService.getReservationById(id);
    }
    
@PostMapping("/ajouterReservation")
public Reservation createReservation(@RequestBody ReservationDto reservation) {
   
    return reservationService.createReservation(reservation);
    }
    

@GetMapping("destroyedReservation/{id}")
public String destroyedReservation(@PathVariable Long id) {
    return reservationService.destroyReservation(id);
}


@PutMapping("modifierReservation/{id}")
public Reservation updateReservation(@PathVariable Long id, @RequestBody Reservation reservationDetails) {
    return reservationService.updateReservation(id, reservationDetails);
    }
    
@DeleteMapping("deleteResevation/{id}")
public void deleteReservation(@PathVariable Long id) {
    reservationService.deleteReservation(id);
    }
    
@GetMapping("/client/{email}")
public List<Reservation> getReservationsByClientEmail(@PathVariable String email) {
    return reservationService.getReservationsByClientEmail(email);
    }
//Reservation  en cours 
@GetMapping("/en-cours")
public List<Reservation> getReservationsEnCours() {
    return reservationService.getReservationsEnCours();
    }
    
//Reservation  terminees
@GetMapping("/terminees")
public List<Reservation> getReservationsTerminees() {
    return reservationService.getReservationsTerminees();
    }
    //Prix total des reservations en cours
@GetMapping("/en-cours/total")
public Double getPrixTotalReservationsEnCours() {
    return reservationService.getPrixTotalReservationsEnCours();
    }
    //Prix total des resrvations terminees 
@GetMapping("/terminees/total")
public Double getPrixTotalReservationsTerminees() {
    return reservationService.getPrixTotalReservationsTerminees();
    }



@GetMapping("/totalReservationDiscours/cour")
public List<DiscoourCourReservation> totalReservationDiscoursCours() {
    return   reservationService.countRerservationCoourDoscour();
}

    
    

}
