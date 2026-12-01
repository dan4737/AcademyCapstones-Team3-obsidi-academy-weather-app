package com.bptn.weatherApp.jpa;

import jakarta.persistence.*;

@Entity
@Table(name = "\"Country\"")
public class Country {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer countryId;
}
