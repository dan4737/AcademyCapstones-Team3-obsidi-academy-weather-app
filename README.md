# Weather App

A full-stack weather application built as the Obsidi Academy capstone project by Team 3.

Users sign up, verify their email, log in, and search for the current weather in any city. Each search can be saved to the user's history, and users can keep a list of up to 8 favourite cities.

## Features

- Sign up with email verification
- Log in with JWT authentication
- Reset a forgotten password by email
- Search current weather by city (data from the OpenWeather API)
- View the 10 most recent saved weather searches
- Add, list and remove favourite cities (maximum 8 per user)
- AI "What to Wear" clothing suggestion for the searched city (OpenAI API, front end only)

## Tech stack

| Part | Technology |
|---|---|
| Back end | Java 21, Spring Boot 4.2, Spring Security, Spring Data JPA, Maven |
| Database | PostgreSQL (H2 in-memory for the `test` profile) |
| Authentication | JSON Web Tokens (auth0 java-jwt) |
| Email | Spring Mail with Thymeleaf templates, sent through Gmail SMTP |
| Front end | React 19, Vite, Tailwind CSS, React Router, Axios, Formik, Yup |
| External API | OpenWeather Current Weather API |

## Project structure

```
.
├── weatherAppBackend/
│   └── weatherApp/          Spring Boot application
│       ├── pom.xml
│       └── src/main/
│           ├── java/com/bptn/weatherApp/
│           │   ├── controller/   REST endpoints
│           │   ├── service/      business logic
│           │   ├── repository/   database access
│           │   ├── jpa/          entities
│           │   ├── security/     JWT handling
│           │   └── exception/    error handling
│           └── resources/
│               ├── application.yml   Spring, database and mail settings
│               ├── config.yml        JWT, OpenWeather and client settings
│               └── templates/        email templates
└── weatherAppFrontend/      React application
    ├── package.json
    └── src/
        ├── user/            sign up, log in, verify email, reset password
        ├── components/      weather, favourites, header and other UI
        ├── util/ApiUtil.jsx calls to the back end
        ├── util/OpenAiUtil.jsx calls to the OpenAI API
        └── common/constants.jsx   back-end URL
```

## Prerequisites

Install these before you start:

- **Java 21** (JDK)
- **Node.js 20.19 or newer**, which includes npm
- **PostgreSQL** database, local or hosted (the team uses Supabase)
- **OpenWeather API key**, free from https://openweathermap.org/api
- **Git**

Maven does not need to be installed. The project includes the Maven wrapper (`mvnw`).

## Getting started

### 1. Clone the repository

```
git clone https://github.com/dan4737/AcademyCapstones-Team3-obsidi-academy-weather-app.git
```

```

### 2. Set up the database

The back end validates the database schema on startup and does not create tables. These five tables must exist in the `public` schema before the app will start:

- `"User"`
- `"Country"`
- `"City"`
- `"Weather"`
- `"FavouriteCity"`

Table and column names are case-sensitive camelCase, so they must be created with double quotes, for example `"userId"`.

TODO: add the `CREATE TABLE` scripts to the repo and link them here. Until then, ask a team member for the scripts.

### 3. Create the back-end `.env` file

Create a file named `.env` in `weatherAppBackend/weatherApp/`. It is ignored by Git and must never be committed.

```
DB_URL=jdbc:postgresql://<host>:<port>/<database>
DB_USERNAME=<database username>
DB_PASSWORD=<database password>
JWT_SECRET=<a long random string>
WEATHER_API_KEY=<your OpenWeather API key>
EMAIL_PASSWORD=your AppPassword>

```

| Variable | Required | What it is |
|---|---|---|
| `DB_URL` | Yes | JDBC URL of the PostgreSQL database |
| `DB_USERNAME` | Yes | Database user |
| `DB_PASSWORD` | Yes | Database password |
| `JWT_SECRET` | Yes | Secret used to sign login tokens. Use a long random string and keep it private. |
| `WEATHER_API_KEY` | Yes, for weather search | OpenWeather API key. The app starts without it, but weather searches fail. |

On an IPv4-only network with Supabase, use the session pooler URL for `DB_URL`.

Email settings (Gmail SMTP account) are in `src/main/resources/application.yml` under `spring.mail`. To send from a different account, change the username and app password there.

### 4. Run the back end

From `weatherAppBackend/weatherApp/`:

```
./mvnw spring-boot:run
```

On Windows:

```
mvnw.cmd spring-boot:run
```

You can also open `weatherAppBackend/weatherApp` in IntelliJ IDEA and run the main application class.

The back end starts on **http://localhost:8080**. It is ready when the log shows `Tomcat started on port 8080`.

### 5. Run the front end

Open a second terminal. From `weatherAppFrontend/`:

```
npm install
```

```
npm run dev
```

The front end starts on **http://localhost:5173**. Open that address in a browser.

Both the back end and the front end must be running at the same time.

## Using the app

1. Open http://localhost:5173 and sign up.
2. Open the verification email and follow the link.
3. Log in.
4. Search for a city to see its current weather.
5. Save searches to your history and add cities to your favourites.

## AI feature: What to Wear

The Current Weather page has a **What should I wear?** button under the weather details. Clicking it sends the weather shown on the card to OpenAI's API and displays a clothing suggestion: the conditions to expect, an outfit, accessories to bring, and a tip.

This feature is front end only. The back end is not involved and was not changed.

### Set up the OpenAI API key

1. Create an API key at https://platform.openai.com/api-keys. The OpenAI API needs billing set up on the account.
2. Create a file named `.env` in `weatherAppFrontend/` (next to `package.json`). It is ignored by Git and must never be committed.

```
VITE_OPENAI_API_KEY=<your OpenAI API key>
```

3. Restart the front end (`npm run dev`). Vite reads the `.env` file only when it starts.

| Variable | Required | What it is |
|---|---|---|
| `VITE_OPENAI_API_KEY` | Yes, for the What to Wear feature | OpenAI API key. Without it the rest of the app works and the feature shows a message asking for the key. |
| `VITE_OPENAI_MODEL` | No | OpenAI model to use. Defaults to `gpt-4.1-mini`. |

Because the feature is front end only, the key is sent from the browser and can be seen in the browser's network tab. Use a key with a low spending limit and do not deploy the app publicly with it.

### How to use it

1. Log in and open **Current Weather**.
2. Search for a city.
3. Click **What should I wear?** under the weather details.
4. Read the suggestion. Click **Get another suggestion** for a new one, or search another city to start again.

### How it works

| File | What it does |
|---|---|
| `weatherAppFrontend/src/util/OpenAiUtil.jsx` | Builds the prompt from the weather data, calls OpenAI's Chat Completions API with axios, and returns the suggestion or an error message |
| `weatherAppFrontend/src/components/WhatToWear/WhatToWear.jsx` | The button, loading state, error message and suggestion card |
| `weatherAppFrontend/src/components/CurrentWeatherData/WeatherData.jsx` | Shows the `WhatToWear` component under the weather details |

Only the weather values are sent to OpenAI: city, country code, description, temperatures, humidity, wind speed, cloudiness and visibility. No user details are sent.

### Resources used

- OpenAI API reference, Chat Completions: https://platform.openai.com/docs/api-reference/chat
- OpenAI guide to JSON responses: https://platform.openai.com/docs/guides/structured-outputs
- OpenAI models list: https://platform.openai.com/docs/models
- OpenAI API keys: https://platform.openai.com/api-keys
- Vite environment variables: https://vite.dev/guide/env-and-mode
- Axios documentation: https://axios-http.com/docs/intro
- React `useState`: https://react.dev/reference/react/useState
- React Icons: https://react-icons.github.io/react-icons/
- Tailwind CSS documentation: https://tailwindcss.com/docs
- Claude Code (AI coding assistant) was used to help plan and write the feature: https://claude.com/claude-code

## API reference

Base URL: `http://localhost:8080`

All endpoints except sign up, log in and the reset-password email need this header:

```
Authorization: Bearer <token>
```

The token is returned in the `Authorization` response header when you log in.

### Users

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/user/signup` | No | Create an account and send a verification email |
| GET | `/user/verify/email` | Token from the email | Mark the email as verified |
| POST | `/user/login` | No | Log in; returns the user and a token in the `Authorization` header |
| GET | `/user/reset/{emailId}` | No | Send a reset-password email |
| POST | `/user/reset?password=<new password>` | Token from the email | Set a new password |

### Weather

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/weathers/{city}/{save}` | Yes | Current weather for a city. `save` is `true` or `false` and controls whether the result is saved to history. |
| GET | `/weathers` | Yes | The 10 most recent saved weather searches |

### Favourite cities

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/favourites/{cityId}` | Yes | Add a city to favourites |
| GET | `/favourites` | Yes | List favourite cities |
| DELETE | `/favourites/{favouriteCityId}` | Yes | Remove a favourite city |

Interactive API documentation is available at http://localhost:8080/swagger-ui.html while the back end is running.

## Configuration

| Setting | Where | Default |
|---|---|---|
| Back-end port | `application.yml` | `8080` |
| Front-end URL used in email links | `config.yml` → `client.url` | `http://localhost:5173` |
| Back-end URL used by the front end | `weatherAppFrontend/src/common/constants.jsx` | `http://localhost:8080` |
| Token lifetime | `config.yml` → `jwt.expiration` | 24 hours |
| Maximum favourite cities | `config.yml` → `favourite.cities.max` | `8` |

### Profiles

| Profile | Database | How to use |
|---|---|---|
| `default` | PostgreSQL from `.env` | Used when no profile is set |
| `prod` | PostgreSQL from `.env` | `SPRING_PROFILES_ACTIVE=prod` |
| `test` | H2 in-memory | `SPRING_PROFILES_ACTIVE=test` |

## Front-end scripts

Run these from `weatherAppFrontend/`:

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with oxlint |

## Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| `Could not resolve placeholder 'DB_URL'` or `'JWT_SECRET'` on startup | The `.env` file is missing, in the wrong folder, or missing that variable. It must be in `weatherAppBackend/weatherApp/`. |
| Startup fails with a schema validation error | A table or column is missing or named differently. Check the tables in step 2, including the quoted camelCase names. |
| `403 Forbidden` or `401 Unauthorized` on a request | The `Authorization` header is missing, or the token has expired. Log in again. |
| Weather search returns `500` | Check that `WEATHER_API_KEY` is set and valid, then read the `ERROR` line in the back-end log. |
| A code change has no effect | Stop the back end, rebuild, and start it again. |
| Verification or reset email does not arrive | Check the spam folder, then check the mail settings in `application.yml`. |
| Front end cannot reach the back end | Confirm the back end is running on port 8080 and that `API_BASE_URL` in `constants.jsx` matches. |

## Contributing

- Create a feature branch from `dev`.
- Open a pull request into `dev` when the work is ready.
- Never commit `.env`, `node_modules/` or `dist/`.

## Team

Obsidi Academy Cohort 11, Team 3.
