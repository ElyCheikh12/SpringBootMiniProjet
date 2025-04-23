package com.example.demo.StudentDto;

public class ReservationDto {
private Integer id;
private String dateDebut;
private String dateFin;
private Integer prixTotal;
public ReservationDto() {
    
}
public ReservationDto( Integer id , String dateDebut , String  dateFin , Integer prixTotal  ) {
    this.id=id;
    this.dateDebut=dateDebut;
    this.dateFin=dateFin;
    this.prixTotal=prixTotal;
   
    
}
public Integer getId() {
    return id;
}
public void setId(Integer id) {
    this.id = id;
}
public String getDateDebut() {
    return dateDebut;
}
public void setDateDebut(String dateDebut) {
    this.dateDebut = dateDebut;
}
public String getDateFin() {
    return dateFin;
}
public void setDateFin(String dateFin) {
    this.dateFin = dateFin;
}
public Integer getPrixTotal() {
    return prixTotal;
}
public void setPrixTotal(Integer prixTotal) {
    this.prixTotal = prixTotal;
}

}
