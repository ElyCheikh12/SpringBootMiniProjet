package com.example.demo.Model;



import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.GenerationType;

@Table(name="Reservation")
@Entity
public class Reservation {
   
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Integer id ;
    private String dateDebut;
    private String dateFin;
    private Integer prixTotal;
    private Boolean status;
    

    public Boolean getStatus() {
        return status;
    }
    public void setStatus(Boolean status) {
        this.status = status;
    }

    @ManyToOne
    @JoinColumn(name= "chamber_id" , referencedColumnName = "id")
    private Chamber chamber;

   
public  Reservation ( String dateDebut , String dateFin , Integer prixToatl ,Chamber c , Boolean status) {
    this.dateDebut=dateDebut ;
     this.dateFin=dateFin ; 
     this.prixTotal=prixToatl;
     this.chamber=c;
     this.status=status;
}
    public Chamber getChamber() {
        return chamber;
    }

    public void setChamber(Chamber chamber) {
        this.chamber = chamber;
    }

    public Reservation()
 {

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
