package com.example.demo.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Table(name = "Chamber")
@Entity
public class Chamber {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id ;
    private String name;
    private String type;
    private String prixjour;
    
    public Chamber() {
    
  }


public String getType() {
    return type;
}
public void setType(String type) {
    this.type = type;
}




public String getPrixJour() {
    return prixjour;
}
public void setPrixJour(String prixJour) {
    prixjour = prixJour;
}
public Integer getId() {
    return id;
}
public void setId(Integer id) {
    this.id = id;
}
public String getName() {
    return name;
}
public void setName(String name) {
    this.name = name;
}


}