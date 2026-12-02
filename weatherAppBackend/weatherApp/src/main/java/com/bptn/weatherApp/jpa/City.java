package com.bptn.weatherApp.jpa;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.List;

@Entity
@Table(name = "\"City\"")
@Getter
@Setter
public class City implements Serializable {
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "\"cityId\"")
    private Integer cityId;

    @Column(precision = 38, scale = 4)
    private BigDecimal latitude;

    @Column(precision = 38, scale = 4)
    private BigDecimal longitude;

    private String name;

    private String timezone;

    @Column(name = "\"weatherCityId\"")
    private Integer weatherCityId;

    @ManyToOne
    @JsonManagedReference
    @JoinColumn(name = "\"countryId\"")
    private Country country;

    @JsonIgnore
    @OneToMany(mappedBy = "city")
    @JsonIgnore
    private List<Weather> weathers;

    @JsonBackReference
    @OneToMany(mappedBy = "city")
    private List<FavouriteCity> favouriteCities;
}
