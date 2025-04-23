package com.example.demo.Controller;

import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Services.ReservationService;
import com.example.demo.StudentDto.ReservationDto;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;



@RestController
public class ReservationController {
    @Autowired
    private ReservationService reservationService;
    @PostMapping("/makeReservation/")
    public String makeRes(@RequestBody ReservationDto reservationDetails) {
        return this.reservationService.makeReservation(reservationDetails);
       
    }

  

   
    @GetMapping("/destroyedReservation/{id}")
    public String destroyReservation(@PathVariable Integer id ) {
        return this.reservationService.destroyedReservation(id);
    }
    
    // affiche reservations en cours /  affiche reservations terminees
//   le prix total 
// 
}
