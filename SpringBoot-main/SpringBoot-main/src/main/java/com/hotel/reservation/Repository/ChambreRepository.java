package com.hotel.reservation.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hotel.reservation.Model.Chambre;


public interface ChambreRepository extends JpaRepository<Chambre, Long> {
    List<Chambre> findByDisponible(Boolean disponible);
    List<Chambre> findByTypeAndDisponible(String type, Boolean disponible);
    Optional<Chambre> findByNumero(Integer numero);
}