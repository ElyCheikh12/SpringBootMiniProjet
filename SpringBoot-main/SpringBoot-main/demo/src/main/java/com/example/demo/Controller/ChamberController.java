package com.example.demo.Controller;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.Chamber;
import com.example.demo.Services.ChamberServices;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;


@RestController
public class ChamberController {
@Autowired
private ChamberServices chamberService;
@PostMapping("/addChamber")
public Chamber save(@RequestBody  Chamber chamber) {
    return this.chamberService.Save(chamber);
}
@GetMapping("/getChmabers")
public List<Chamber> getChambers() {
    return this.chamberService.getChambers();

}
@GetMapping("/getChmaner/{id}")
public Chamber  getChamber(@PathVariable Integer id ) {
    return this.chamberService.getChmaber(id);
}


@PutMapping("/updateChamber/{id}")
public ResponseEntity<String> updateChamber(@PathVariable Integer id, @RequestBody Chamber chamber) {
    String result = chamberService.updateChamber(id, chamber);
    if (result.equals("Updated Successfully")) {
        return ResponseEntity.ok(result);
    } else {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(result);
    }
}


@DeleteMapping("/deleteChmaber/{id}")
public String deletedChamber(@PathVariable Integer id) {
   return this.chamberService.deletdChamber(id);

}

}
