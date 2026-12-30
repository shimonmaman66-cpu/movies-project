import { readDataPromise, writeDataPromise } from "./file.service.js";

export async function showAllMovies() {
  const data = await readDataPromise();
  const movies = JSON.parse(data);
  return movies.map((m) => `${m.id}. ${m.title}`).join("\n");
}

export async function searchById(id) {
  const data = await readDataPromise();
  const movies = JSON.parse(data);
  const search = movies.find((m) => m.id === Number(id));
  if (!search) {
    return "movie not found";
  }

  return search;
}

function getId(movies) {
  let maxId = 0;

  for (const movie of movies) {
    if (movie.id > maxId) {
      maxId = movie.id;
    }
  }
  return maxId + 1;
}

export async function createMovie(title, genre, year, rating) {
  const data = await readDataPromise();
  const movies = JSON.parse(data);
  const newMovie = { id: getId(movies), title, genre, year, rating };

  movies.push(newMovie);
  await writeDataPromise(movies);

  return newMovie;
}

export async function deleteMovie(id) {
  const data = await readDataPromise();
  const movies = JSON.parse(data);
  const checkId = movies.find((m) => m.id === Number(id));

  if (!checkId) {
    return "movie not found";
  }

  const filteredMovies = movies.filter((m) => m.id !== Number(id));

  await writeDataPromise(filteredMovies);
  return "movie deleted successfully";
}

export async function updateRate(id, rating) {
  const data = await readDataPromise();
  const movies = JSON.parse(data);

  const checkMovie = movies.find((m) => m.id === Number(id));
  if (!checkMovie) {
    return "movie not found";
  }

  checkMovie.rating = Number(rating);
  await writeDataPromise(movies);

  return "rating update successfully";
}

export async function searchByName(title) {
  const data = await readDataPromise();
  const movies = JSON.parse(data);

  const checkName = movies.filter((m) =>
    m.title.toLowerCase().includes(title.toLowerCase()),
  );

  if (checkName.length === 0) {
    return "movie not found";
  }

  return checkName;
}

export async function sortByGenre(genre) {
  const data = await readDataPromise();
  const movies = JSON.parse(data);

  const checkGenre = movies.filter(
    (m) => m.genre.toLowerCase() === genre.toLowerCase(),
  );
  if (checkGenre.length === 0) {
    return "movie not found";
  }

  return checkGenre;
}

export async function showStatistics() {
  const data = await readDataPromise();
  const movies = JSON.parse(data);

  const totalMovies = movies.length;
  const sumRatings = movies.reduce((sum, m) => sum + m.rating, 0);
  if (movies.length === 0) {
    return " movies not  found";
  }

  const avg = sumRatings / totalMovies;
  const checkmaxRateMovie = movies.sort((a, b) => b.rating - a.rating);

  const maxMovie = checkmaxRateMovie[0];
  return {
    totalMovies,
    avg,
    maxMovie,
  };
}
