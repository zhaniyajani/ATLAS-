# ATLAS — choose a country and plan a trip

**Team:** Zhaniya Janikeyeva, Ramina Ibragimova
**Course:** VR 113153 Web Development II — Group Project
**Repository:** https://github.com/zhaniyajani/ATLAS-.git

## Description

ATLAS is a travel planning web application. A user picks a country on the world map, compares countries by five World Bank indicators, checks public holidays, reads about cities and then plans a personal trip with a day-by-day list of activities.

ATLAS joins our two individual projects: Zhaniya's **Country Compare** (World Bank indicators) and Ramina's **Holiday Planner** (public holidays).

## Features

- Interactive SVG world map on the home page; every coloured country links to its page
- Country list with text search (name or capital), continent filter, sort by name / population / inflation and pagination (8 per page), all done in MongoDB queries
- Country page with facts, five World Bank numbers and its cities
- Compare two countries side by side
- Public holidays of any country and year (Nager.Date API)
- **Trips (full CRUD):** create, list, view, edit, delete; each user sees only their own trips
- **Activities (full CRUD)** inside a trip: day, time, city; the day must be within the trip
- Holidays that fall on the days of a trip are shown on the trip page (also for trips over New Year)
- **Cities (full CRUD, admin only)** with photo upload (JPG, PNG, WebP, max 5 MB)
- A city that is used in trip activities cannot be deleted
- Registration and login with bcrypt-hashed passwords, sessions, roles member and admin
- REST API with JSON: GET /api/countries, GET /api/countries/:code
- Server-side validation: invalid forms are shown again with messages and the user's values
- Custom 404 page and a central error-handling middleware
- Confirmation before every delete
- Responsive design with a mobile menu

## Technologies

| Layer | Technology |
|---|---|
| Front end | EJS templates, HTML, CSS, plain JavaScript |
| Back end | Node.js, Express 5, Express Router |
| Database | MongoDB with Mongoose |
| Auth | bcrypt, express-session |
| Upload | multer |
| External APIs | Axios: World Bank API, Nager.Date API |
| Config | dotenv |
| Dev | nodemon |

## Data model

Five Mongoose models: User, Country, City, Trip, Activity.

- City.country → Country
- Trip.user → User, Trip.country → Country
- Activity.trip → Trip, Activity.city → City

All references are read with populate(). Validation rules include required, minlength/maxlength, enum (trip status, user role, continent), match (email, time HH:MM), unique (email, country codes) and a custom validator (the last day of a trip cannot be before the first day).

The database diagram is in docs/database-diagram.png. <!-- check the file name -->

## Project structure

app.js              Express setup, middleware, routes
seed.js             fills the database with sample data
config/             db.js (Mongoose connection), indicators.js
models/             User, Country, City, Trip, Activity
controllers/        logic for each part of the site
routes/             Express routers
middleware/         auth.js, upload.js, errorHandler.js
services/           worldBankService.js, holidayService.js (Axios)
utils/              getErrors, formatDate, formatNumber
views/              EJS pages, partials (header, footer, map, city card)
public/             CSS, client JS, posters, uploads
data/               countries.json, cities.json for the seed

## Setup

You need Node.js 20+ and MongoDB (local or Atlas).

npm install
cp .env.example .env      # then fill in the values
node seed.js
npm start

Open http://localhost:3000

### Variables in `.env`

| Variable | Example | Meaning |
|---|---|---|
| PORT | 3000 | port of the server |
| MONGODB_URI | mongodb://127.0.0.1:27017/atlas_travel | MongoDB connection string |
| SESSION_SECRET | any long text | secret for sessions |
| COUNTRY_COMPARE_URL | empty | optional link to Country Compare if it runs locally |
| HOLIDAY_PLANNER_URL | empty | optional link to Holiday Planner if it runs locally |

The server stops with a clear message if MONGODB_URI or SESSION_SECRET is missing.

node seed.js loads 20 countries, 40 cities, 2 users, sample trips and activities, and tries to update World Bank numbers (if the API does not answer, the saved numbers are used).

For development: npm run dev (nodemon).

## Test login

| Role | Email | Password |
|---|---|---|
| Member | aliya@atlas.test | Password123 |
| Admin | admin@atlas.test | Password123 |

The admin can add, edit and delete cities.

## Pages

| Page | Address |
|---|---|
| Home with the map | / |
| Countries (search, sort, pages) | /countries |
| One country | /countries/ITA |
| Compare | /compare |
| Holidays | /holidays |
| Cities / one city / city form | /cities, /cities/:id, /cities/new |
| My trips / one trip / trip form | /trips, /trips/:id, /trips/new |
| Activity form | /trips/:id/activities/new |
| Log in / Create account | /login, /register |

## Work split

| Zhaniya Janikeyeva | Ramina Ibragimova |
|---|---|
| Project setup: app.js, MongoDB connection, layout, CSS, error pages | Trip model with date validation |
| Startup check for .env | Trips: full CRUD (routes, controller, views) |
| City model, full CRUD, photo upload (multer) | Activity model and full CRUD inside trips |
| Protection against deleting a city used in trips | Validation of the activity form |
| Country model, home page with map, search, sort, pagination | Holidays page and holidays in trips (Nager.Date) |
| Country comparison page (World Bank) | Registration and login with bcrypt, roles |
| REST API for countries | Seed data |
| README | |

## Screenshots

![Home](docs/screenshots/home.png)
![Countries](docs/screenshots/countries.png)
![Compare](docs/screenshots/compare.png)
![Trip](docs/screenshots/trip.png)
![Trip form with errors](docs/screenshots/trip-form-errors.png)
![Phone](docs/screenshots/mobile.png)

## Sources

- Express, Mongoose, EJS, multer and bcrypt documentation
- World Bank Indicators API: https://datahelpdesk.worldbank.org/knowledgebase/articles/889392
- Nager.Date public holidays API: https://date.nager.at
- Map shapes: Natural Earth (public domain)

## AI declaration

**Tools used:** Claude

**Share of code that started as AI output:**
const holidays = await getHolidays(trip.country.iso2, trip.startDate.getUTCFullYear());

**Written or changed mainly by hand:**
const years = [];
for (let year = trip.startDate.getUTCFullYear(); year <= trip.endDate.getUTCFullYear(); year++) {
  years.push(year);
}
const lists = await Promise.all(years.map(function (year) {
  return getHolidays(trip.country.iso2, year);
}));
const holidays = lists.flat(); // [[...2026], [...2027]] becomes one list

**Share of code that started as AI output:**
const app = express();

**Written or changed mainly by hand:**
if (!process.env.MONGODB_URI || !process.env.SESSION_SECRET) {
  console.log('Fill in MONGODB_URI and SESSION_SECRET in the file .env (see .env.example)');
  process.exit(1);
}

const app = express();

We reviewed and tested the AI-generated code before using it, and we both understand all the code in this project and can explain it.

Signed:
Zhaniya Janikeyeva
Ramina Ibragimova