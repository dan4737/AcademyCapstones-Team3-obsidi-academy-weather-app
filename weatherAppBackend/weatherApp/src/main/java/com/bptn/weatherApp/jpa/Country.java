package com.bptn.weatherApp.jpa;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

import java.io.Serializable;
import java.util.List;

@Entity
@Table (name="\"Country\"")
public class Country implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    @Column(name = "\"countryId\"")
    private Integer countryId;

    @Column(name = "\"countryCode\"")
    private String countryCode;

    @JsonBackReference
    @OneToMany(mappedBy="country", cascade=CascadeType.ALL)
    private List<City> cities;



    public Country() {

    }

    public Integer getCountryId() {
        return countryId;
    }

    public void setCountryId(Integer countryId) {
        this.countryId = countryId;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public List<City> getCities() {
        return cities;
    }

    public void setCities(List<City> cities) {
        this.cities = cities;
    }

    public City addCity(City city) {

        this.getCities().add(city);
        city.setCountry(this);

        return city;
    }

    @Override
    public String toString() {
        return "Country{" +
                "countryId=" + countryId +
                ", countryCode='" + countryCode + '\'' +
                ", cities=" + cities +
                '}';
    }
}


