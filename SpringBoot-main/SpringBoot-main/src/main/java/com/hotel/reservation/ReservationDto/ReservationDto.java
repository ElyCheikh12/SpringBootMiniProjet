package com.hotel.reservation.ReservationDto;

import java.sql.Date;
import lombok.*;
@Getter
@Setter
@Data


public class ReservationDto {
    private String clientNom;
    private String clientEmail;
    private Integer numero;
    private Date dateArrivee;
    private Date dateDepart;

    public ReservationDto (Integer numero , String clientEmail , String clientNom ,  Date dateArrivee , Date dateDepart ) {
        this.clientEmail=clientEmail;
        this.numero=numero;
        this.clientNom=clientNom;
        this.dateDepart=dateDepart;
        this.dateArrivee=dateArrivee;

    }
}
