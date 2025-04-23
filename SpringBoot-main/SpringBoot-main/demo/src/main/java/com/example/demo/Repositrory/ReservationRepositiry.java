package com.example.demo.Repositrory;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Model.Reservation;

public interface ReservationRepositiry extends JpaRepository<Reservation, Integer> {

}
