const movies = [
  { title: 'Black Panther', year: 2018, rating: 7.3, genre: 'Action', boxOffice: 1347 },
  { title: 'Get Out', year: 2017, rating: 7.7, genre: 'Horror', boxOffice: 255 },
  { title: 'Spider-Man: Into the Spider-Verse', year: 2018, rating: 8.4, genre: 'Animation', boxOffice: 384 },
  { title: 'Moonlight', year: 2016, rating: 7.4, genre: 'Drama', boxOffice: 65 },
  { title: 'Us', year: 2019, rating: 6.8, genre: 'Horror', boxOffice: 255 },
  { title: 'Creed', year: 2015, rating: 7.6, genre: 'Drama', boxOffice: 173 },
];

// Return an array of only movies with box office earnings over $300 million.


// Return an array of the titles of all movies.
const getMovieTitles = (movies) => {
  return movies === 2018;

  /*for (let i = 0; i < movies.length; i++) {
    const movieTitle = movies.filter
    return movies[i].title*/
};

const theseMovies = movies.year(getRecentMovieTitles)
};

// Return the total box office earnings across all movies.
const getTotalBoxOffice = (movies) => {

};

// Return an array of the titles of all movies made in 2018 or later.
const getRecentMovieTitles = (movies) => {
  for (let i = 0; i < movies.length; i++) {
    if (movies.title === year(2018))
      return movies
  };

  module.exports = {
    getBlockbusters,
    getMovieTitles,
    getTotalBoxOffice,
    getRecentMovieTitles,
  };
