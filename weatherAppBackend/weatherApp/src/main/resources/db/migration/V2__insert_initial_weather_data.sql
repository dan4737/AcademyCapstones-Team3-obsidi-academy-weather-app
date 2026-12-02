
-- ==========================================
-- V2: INSERT INITIAL DATABASE DATA
-- ==========================================

-- 1. Insert users
INSERT INTO public."User"
(
    "firstName",
    "lastName",
    "username",
    "phone",
    "emailId",
    "password",
    "emailVerified",
    "createdOn"
)
VALUES
    ('Jane', 'Doe', 'janedoe', '555-123-4567',
     'jane@example.com', 'secret123', false, NOW()),

    ('John', 'Smith', 'jsmith', '555-987-6543',
     'john@example.com', 'secret456', true, NOW()),

    ('Maria', 'Garcia', 'mgarcia', '555-222-3333',
     'maria@example.com', 'secret789', true, NOW()),

    ('David', 'Lee', 'dlee', '555-444-5555',
     'david@example.com', 'secret321', false, NOW()),

    ('Aisha', 'Johnson', 'ajohnson', '555-666-7777',
     'aisha@example.com', 'secret654', true, NOW());


-- 2. Insert countries
INSERT INTO public."Country" ("countryCode")
VALUES
    ('US'),
    ('CA'),
    ('GB');


-- 3. Insert cities
INSERT INTO public."City"
(
    "name",
    "weatherCityId",
    "countryId",
    "timezone",
    "latitude",
    "longitude"
)
VALUES
    ('New York', 5128581,
     (SELECT "countryId" FROM public."Country"
      WHERE "countryCode" = 'US'),
     'America/New_York', 40.7128, -74.0060),

    ('Chicago', 4887398,
     (SELECT "countryId" FROM public."Country"
      WHERE "countryCode" = 'US'),
     'America/Chicago', 41.8781, -87.6298),

    ('Toronto', 6167865,
     (SELECT "countryId" FROM public."Country"
      WHERE "countryCode" = 'CA'),
     'America/Toronto', 43.6532, -79.3832),

    ('Vancouver', 6173331,
     (SELECT "countryId" FROM public."Country"
      WHERE "countryCode" = 'CA'),
     'America/Vancouver', 49.2827, -123.1207),

    ('London', 2643743,
     (SELECT "countryId" FROM public."Country"
      WHERE "countryCode" = 'GB'),
     'Europe/London', 51.5074, -0.1278);


-- 4. Insert weather records
INSERT INTO public."Weather"
(
    "cityId",
    "userId",
    "weatherStatusId",
    "description",
    "icon",
    "sunrise",
    "sunset",
    "temp",
    "feelsLike",
    "tempMin",
    "tempMax",
    "pressure",
    "humidity",
    "visibility",
    "windSpeed",
    "windDirection",
    "cloudsAll",
    "updatedOn"
)
VALUES
    (
        (SELECT "cityId" FROM public."City"
         WHERE "name" = 'New York'),
        (SELECT "userId" FROM public."User"
         WHERE "username" = 'janedoe'),
        800, 'clear sky', '01d',
        '2026-11-30 07:00:00',
        '2026-11-30 16:30:00',
        6.5, 3.2, 4.0, 8.1,
        1018, 55, 10000, 4.6, 290, 0, NOW()
    ),

    (
        (SELECT "cityId" FROM public."City"
         WHERE "name" = 'Toronto'),
        (SELECT "userId" FROM public."User"
         WHERE "username" = 'jsmith'),
        803, 'broken clouds', '04d',
        '2026-11-30 07:30:00',
        '2026-11-30 16:42:00',
        1.8, -2.4, 0.5, 3.0,
        1012, 72, 9000, 5.1, 250, 75, NOW()
    ),

    (
        (SELECT "cityId" FROM public."City"
         WHERE "name" = 'London'),
        (SELECT "userId" FROM public."User"
         WHERE "username" = 'mgarcia'),
        500, 'light rain', '10d',
        '2026-11-30 07:43:00',
        '2026-11-30 15:55:00',
        9.3, 7.1, 8.0, 10.4,
        1005, 87, 7000, 3.9, 210, 90, NOW()
    );


-- 5. Insert favourite cities
-- Example initial favourites
INSERT INTO public."FavouriteCity"
(
    "cityId",
    "userId",
    "createdOn"
)
VALUES
    (
        (SELECT "cityId" FROM public."City"
         WHERE "name" = 'Toronto'),
        (SELECT "userId" FROM public."User"
         WHERE "username" = 'janedoe'),
        NOW()
    ),
    (
        (SELECT "cityId" FROM public."City"
         WHERE "name" = 'New York'),
        (SELECT "userId" FROM public."User"
         WHERE "username" = 'jsmith'),
        NOW()
    );
