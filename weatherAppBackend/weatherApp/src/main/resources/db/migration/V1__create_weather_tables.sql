-- V1__create_weather_app_tables.sql

-- User table
CREATE TABLE public."User" (
                               "userId" integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                               "firstName" varchar NOT NULL,
                               "lastName" varchar NOT NULL,
                               "username" varchar NOT NULL UNIQUE,
                               "phone" varchar NOT NULL,
                               "emailId" varchar NOT NULL UNIQUE,
                               "password" varchar NOT NULL,
                               "emailVerified" boolean NOT NULL,
                               "createdOn" timestamp without time zone NOT NULL
);

-- Country table
CREATE TABLE public."Country" (
                                  "countryId" integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                                  "countryCode" varchar NOT NULL
);

-- City table
CREATE TABLE public."City" (
                               "cityId" integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                               "name" varchar NOT NULL,
                               "weatherCityId" integer NOT NULL,
                               "countryId" integer NOT NULL
                                   REFERENCES public."Country" ("countryId"),
                               "timezone" varchar NOT NULL,
                               "latitude" numeric NOT NULL,
                               "longitude" numeric NOT NULL
);

-- Weather table
CREATE TABLE public."Weather" (
                                  "weatherId" integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                                  "cityId" integer NOT NULL REFERENCES public."City" ("cityId"),
                                  "userId" integer NOT NULL REFERENCES public."User" ("userId"),
                                  "weatherStatusId" integer NOT NULL,
                                  "description" varchar NOT NULL,
                                  "icon" varchar NOT NULL,
                                  "sunrise" timestamp without time zone NOT NULL,
                                  "sunset" timestamp without time zone NOT NULL,
                                  "temp" numeric NOT NULL,
                                  "feelsLike" numeric NOT NULL,
                                  "tempMin" numeric NOT NULL,
                                  "tempMax" numeric NOT NULL,
                                  "pressure" numeric NOT NULL,
                                  "humidity" numeric NOT NULL,
                                  "visibility" numeric NOT NULL,
                                  "windSpeed" numeric NOT NULL,
                                  "windDirection" numeric NOT NULL,
                                  "cloudsAll" numeric NOT NULL,
                                  "updatedOn" timestamp without time zone NOT NULL
);

-- Favourite city table
CREATE TABLE public."FavouriteCity" (
                                        "favouriteCityId" integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                                        "cityId" integer NOT NULL REFERENCES public."City" ("cityId"),
                                        "userId" integer NOT NULL REFERENCES public."User" ("userId"),
                                        "createdOn" timestamp without time zone NOT NULL
);