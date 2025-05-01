package com.hotel.reservation.Service;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import com.hotel.reservation.Model.Chambre;
import com.hotel.reservation.Repository.ChambreRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ChambreService {
    private final ChambreRepository chambreRepository;
    public List<Chambre> getAllChambres() {
        return chambreRepository.findAll();
    }
    
    public Chambre getChambreById(Long id) {
        return chambreRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Chambre non trouvée"));
    }
    
    public Chambre createChambre(Chambre chambre) {
        chambre.setDisponible(true);
        return chambreRepository.save(chambre);
    }
    
    public Chambre updateChambre(Long id, Chambre chambreDetails) {
        Chambre chambre = getChambreById(id);
        chambre.setNumero(chambreDetails.getNumero());
        chambre.setType(chambreDetails.getType());
        chambre.setPrixParNuit(chambreDetails.getPrixParNuit());
        chambre.setCapacite(chambreDetails.getCapacite());
        chambre.setDisponible(chambreDetails.getDisponible());
        return chambreRepository.save(chambre);
    }
    
    public void deleteChambre(Long id) {
        chambreRepository.deleteById(id);
    }
    
    public List<Chambre> getChambresDisponibles() {
        return chambreRepository.findByDisponible(true);
    }

    public Integer getCountChmabre () {
        Integer count = chambreRepository.findAll().size();
        return count;
        
    }
}
