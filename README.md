# ATLAS

ATLAS helps to choose a country and to plan a trip day by day.

**Team:** Zhaniya Janikeyeva, Ramina Ibragimova

![Home page](docs/screenshots/home.png)

## Features

- World map and a list of 20 countries with search, filter, sorting and pages
- Page of a country: five World Bank numbers and cities
- Comparison of two countries
- Public holidays of a country for a year
- Trips: create, view, edit, delete
- Plan of a trip: activities with a day, time and city; holidays that fall on the trip
- Cities: the administrator can add, edit and delete them

Optional extensions:

- Registration and login with bcrypt and sessions, roles `member` and `admin`
- Public APIs through Axios: Nager.Date and World Bank
- REST API: `/api/countries` and `/api/countries/ITA`
- Photo upload for cities with multer

## Our individual projects

| Project | Author | What we use in ATLAS |
| --- | --- | --- |
| [Country Compare](https://github.com/zhaniyajani/country-compare) | Zhaniya | the five World Bank indicators and the idea of comparison |
| [Holiday Planner](https://github.com/ibragimovarmn-dotcom/holiday-planner) | Ramina | public holidays from Nager.Date |

If these projects are running on the same computer, write their addresses in `.env`, and ATLAS will open the same country there:

```
COUNTRY_COMPARE_URL=http://localhost:3001
HOLIDAY_PLANNER_URL=http://localhost:3002
```

## Technologies

Node.js, Express, EJS, MongoDB, Mongoose, Axios, express-session, bcrypt, multer, dotenv, plain CSS and JavaScript.

## Setup

You need Node.js 20.19 or newer and MongoDB (on the computer or MongoDB Atlas).

1. `npm install`
2. Copy `.env.example` to `.env` and fill it in:

   | Variable | Meaning |
   | --- | --- |
   | `PORT` | port of the server |
   | `MONGODB_URI` | address of the database |
   | `SESSION_SECRET` | any long text |

3. `node seed.js` saves the sample data. It deletes the old data first.
4. `npm start` and open http://localhost:3000

## Test accounts

| Email | Password | Role |
| --- | --- | --- |
| aliya@atlas.test | Password123 | member, has trips |
| admin@atlas.test | Password123 | admin, can change cities |

## Structure

```
app.js         start of the application
config/        database connection, list of the five indicators
models/        User, Country, City, Trip, Activity
routes/        which address goes to which function
controllers/   the logic
middleware/    login check, photo upload, errors
services/      requests to the two APIs
utils/         small helpers: dates, numbers, form errors
views/         EJS pages
public/        CSS, JavaScript, pictures
data/          countries and cities for seed.js
docs/          project plan, database diagram, screenshots
```

## Database

![Database diagram](docs/database-diagram.png)

File for draw.io: `docs/database-diagram.drawio`

## Work split

| Zhaniya Janikeyeva | Ramina Ibragimova |
| --- | --- |
| City: full CRUD, photo upload | Trip: full CRUD |
| Country: list, search, sorting, pages | Activity: CRUD |
| Comparison, World Bank | Public holidays |
| REST API | Registration, login, roles |

[Check this table against the Git history before the submission.]

## Screenshots

| | |
| --- | --- |
| ![Countries](docs/screenshots/countries.png) | ![Country](docs/screenshots/country.png) |
| ![Comparison](docs/screenshots/compare.png) | ![Trip](docs/screenshots/trip.png) |
| ![Holidays](docs/screenshots/holidays.png) | ![Form with errors](docs/screenshots/form.png) |
| ![Phone](docs/screenshots/mobile.png) | |

## Sources

- [World Bank Open Data](https://data.worldbank.org/), [Nager.Date](https://date.nager.at/), map from [Natural Earth](https://www.naturalearthdata.com/)
- Font: Sofia Sans (SIL Open Font License)
- The posters in `public/posters` were drawn with code by an AI assistant
- [Tutorials or code you adapted]

## AI declaration

[Fill this in truthfully and sign it yourselves.]

- Tools used: [names]
- Share of the code that started as AI output: [about N%]
- Parts written mainly by hand: [list]
- We both understand all the code in this project and can explain it.

Signed: [Zhaniya Janikeyeva, date], [Ramina Ibragimova, date]
