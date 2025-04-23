package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;

import com.example.demo.Model.Chamber;
import com.example.demo.Repositrory.ChmaberRepository;
@Service
public class ChamberServices {
    @Autowired
   private ChmaberRepository chmanberRepo;

    public Chamber Save(Chamber chamber) {
         return this.chmanberRepo.save(chamber);
        
    }

    public List<Chamber>  getChambers() {
        return this.chmanberRepo.findAll();
        
    }

    public Chamber getChmaber(Integer id) {
        Optional<Chamber> a= this.chmanberRepo.findById(id);
        if (a.isPresent()) {
            return a.get();
        }else {
            return null;
        }
    }

    public String updateChamber(Integer id, Chamber chamber) {
        Optional<Chamber> existingChamber = chmanberRepo.findById(id);
        if (existingChamber.isPresent()) {
            chamber.setId(id); // Ensure the ID is set correctly
            chmanberRepo.save(chamber);
            return "Updated Successfully";
        } else {
            return "Chamber not found with id: " + id;
        }
    }
    

    public String deletdChamber(Integer id) {
        Optional<Chamber> a=this.chmanberRepo.findById(id);
        if (a.isPresent()) {
            this.chmanberRepo.deleteById(id);
            return "Deletd Avec Succes";
        }
        return null;
    }

}
