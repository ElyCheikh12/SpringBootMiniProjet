package com.hotel.reservation.Controller;
import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.hotel.reservation.Model.Chambre;
import com.hotel.reservation.Service.ChambreService;
import lombok.RequiredArgsConstructor;
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ChambreController {
    private final ChambreService chambreService;
    @PreAuthorize("hasRole('USER')")
    @GetMapping("/chambres")
    public List<Chambre> getAllChambres() {
        return chambreService.getAllChambres();
    }
    
    @GetMapping("/chambre/{id}")
    public Chambre getChambreById(@PathVariable Long id) {
        return chambreService.getChambreById(id);
    }
    
    @PostMapping("/ajouterChambre")
    public Chambre createChambre(@RequestBody Chambre chambre) {
        return chambreService.createChambre(chambre);
    }
    
    @PutMapping("/modifierChambres/{id}")
    public Chambre updateChambre(@PathVariable Long id, @RequestBody Chambre chambreDetails) {
        return chambreService.updateChambre(id, chambreDetails);
    }
    
    @DeleteMapping("/deleteChambre/{id}")
    public void deleteChambre(@PathVariable Long id) {
        chambreService.deleteChambre(id);
    }
    
    @GetMapping("chambres/disponibles")
    public List<Chambre> getChambresDisponibles() {
        return chambreService.getChambresDisponibles();
    }

    @GetMapping("/countChmabre")
    public Integer getCountChmabre() {
        return chambreService.getCountChmabre();
    }


}