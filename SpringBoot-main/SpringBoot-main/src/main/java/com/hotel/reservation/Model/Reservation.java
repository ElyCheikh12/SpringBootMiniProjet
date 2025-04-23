package com.hotel.reservation.Model;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import lombok.Data;
import lombok.Getter;
import jakarta.persistence.TemporalType;
import lombok.AllArgsConstructor;   
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.util.Date;


@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String clientNom;
    private String clientEmail;
    
    @Temporal(TemporalType.DATE)
    private Date dateArrivee;
    
    @Temporal(TemporalType.DATE)
    private Date dateDepart;
    private Double prixTotal;
    private boolean statut; // "confirmée- 1 ", "annulée 0"
    
    @ManyToOne
    @JoinColumn(name = "chambre_id")
    private Chambre chambre;
    
    // Getters et setters générés par Lombok
    public Reservation(String clientNom ,String clientEmail ,  Date dateDepart ,  Date dateArrivee  , Double prixTotal , Chambre chambre) {
        this.clientNom = clientNom;
        this.clientEmail = clientEmail;
        this.dateArrivee = dateArrivee;
        this.dateDepart = dateDepart;
        this.prixTotal = prixTotal;
        this.chambre = chambre;
    }
}
