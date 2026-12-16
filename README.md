# Cine Reviews

An basic backend application with Node + Express + Mongo and HTML5. Allows users to look at movie reviews and make their own reviews.

**Link** (Deployed through Render): https://cine-reviews.onrender.com/

**Author:** Deepika Arulselvan

**Class Link:** https://johnguerra.co/classes/webDevelopment_online_fall_2026/index.html

**Project Objective:** Implement a simple backend application Node, Express, Mongo and HTML5. Should be implemented without the use of CJS modules, Mongoose, or Template engines.

## Screenshots of UI

Movie Reviews Page
![Movie Reviews Page](./screenshots/movie_reviews.png)

Make a Review Page
![Movie Review Form](./screenshots/review_form.png)

## Instructions to build

```bash
git clone
```

```bash
cd cine-reviews
```

create an `.env` file with these variables

```text
MONGODB_URI="your-database-connection-string"
MONGODB_NAME="CineReviews"
```

Then you can run

```bash
npm run seed
```

```bash
node backend.js
```

This project was deployed publicly through Render

- Environment variables: `MONGODB_DB`, `MONGODB_URI`
- Build command: `npm install`
- Start command: `node backend.js`

## Gen AI use

Used Copilot to generate data records

> As a JSON format, can you provide 1000 rows of data. Each row should contain: ‘id’, ‘movie_name’, ‘genre’, ‘release_year’, and ‘review’.
> ‘id’ unique id
> ‘movie_name’ as data type string, movie names are names of movies
> ‘genre’ as data type string, genre is the genre of the movie
> ‘release_year’ as data type string, release year is the year the movie was released in
> ‘review’ as data type string, review is a short review on the movie
