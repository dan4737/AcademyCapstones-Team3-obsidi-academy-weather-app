package com.bptn.weatherApp.jpa;

import jakarta.persistence.*;

@Entity
@Table(name = "\"Weather\"")
public class Weather {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer weatherId;

    @ManyToOne
    @JoinColumn(name = "\"cityId\"")
    private City city;
}