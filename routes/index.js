var express = require("express");
const fetch = require("node-fetch");
var router = express.Router();

// créez une route /movies chargée de faire une requête vers le webservice The Movie Database
// afin de récupérer les dernières "découvertes" proposées par l’API.
// Utiliser https://api.themoviedb.org/3/discover/movie

router.get("/movies", (req, res) => {
  const url = "https://api.themoviedb.org/3/discover/movie";
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${process.env.TMDB_BEARER_TOKEN}`,
    },
  };

  fetch(url, options)
    .then((response) => response.json())
    .then((data) =>
      res.json({
        movies: data.results,
      })
    )
    .catch((err) => console.error(err));
});

module.exports = router;
