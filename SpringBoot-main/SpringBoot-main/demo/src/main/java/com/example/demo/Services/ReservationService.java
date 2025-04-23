package com.example.demo.Services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Model.Chamber;
import com.example.demo.Model.Reservation;
import com.example.demo.Repositrory.ChmaberRepository;
import com.example.demo.Repositrory.ReservationRepositiry;
import com.example.demo.StudentDto.ReservationDto;

@Service
public class ReservationService {
    @Autowired
   private ChmaberRepository chamberRepo;
   @Autowired
   private ReservationRepositiry reservationRepo;

    public String makeReservation(ReservationDto reservationDto) {
    
        if (reservationDto.getId() !=null) {
            Optional<Chamber> c=this.chamberRepo.findById(reservationDto.getId());
            if (c.isPresent()) {
                Reservation res= new Reservation(reservationDto.getDateDebut() , reservationDto.getDateFin(), reservationDto.getPrixTotal() ,c.get()  , true);
                this.reservationRepo.save(res);
                return "Reservation Succesfuuly";

            }
           
        }
        return "error ";
    }

    public String destroyedReservation(Integer id) {
        if (id !=null) {
            Optional<Reservation> r =this.reservationRepo.findById(id);
            if (r.isPresent()) {
             Reservation res= r.get();
             res.setStatus(false);
             this.reservationRepo.save(res);
             System.out.println(r.get().getStatus());
             return "Reservation temnier avec Succes";
            }else {
                return null;
            }
        }
        return "error";
    }
}
