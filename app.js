import { createInterface } from "node:readline/promises";
import {
  titleValidation,
  yearValidation,
  ratingValidation,
} from "./utils/validator.js";

import {
  showAllMovies,
  searchById,
  createMovie,
  deleteMovie,
  updateRate,
  searchByName,
  sortByGenre,
  showStatistics,
} from "./services/movie.service.js";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu() {
  console.log("==============================");
  console.log("Movie Collection Manager");
  console.log("==============================");
  console.log("1. Show all movies");
  console.log("2. Show by id");
  console.log("3. Create new movie");
  console.log("4. Delete movie");
  console.log("5. Update rate");
  console.log("6. Search by name");
  console.log("7. Sort by genre");
  console.log("8. Show statistics");
  console.log("9. Exit");
}

async function menuAction() {
  let choice = "";

  while (choice !== "9") {
    showMenu();
    choice = await rl.question("please enter your choice:");
    try {
      switch (choice) {
        case "1":
          console.log(await showAllMovies());
          break;

        case "2":
          const id = await rl.question("please enter movie id: ");
          console.log(await searchById(id));
          break;

        case "3":
          let title = await rl.question("please enter movie title: ");
          while (!titleValidation(title)) {
            console.log("invalid title ");
            title = await rl.question("please enter movie title: ");
          }

          const genre = await rl.question("please enter movie genre: ");

          let year = Number(await rl.question("please enter movie year: "));
          while (!yearValidation(year)) {
            console.log("Invalid year");
            year = Number(await rl.question("please enter movie year: "));
          }

          let rating = await rl.question("please enter movie rating: ");
          while (!ratingValidation(rating)) {
            console.log("invalid rating");
            rating = Number(await rl.question("please enter movie rating: "));
          }
          console.log(await createMovie(title, genre, year, Number(rating)));
          break;

        case "4":
          const idDelete = await rl.question("please enter movie id: ");
          console.log(await deleteMovie(idDelete));
          break;

        case "5": {
          const idUpdate = await rl.question("please enter movie id: ");

          let ratingUpdate = await rl.question("please enter movie rating: ");

          while (!ratingValidation(ratingUpdate)) {
            console.log("invalid rating");
            ratingUpdate = await rl.question("please enter movie rating: ");
          }

          console.log(await updateRate(idUpdate, Number(ratingUpdate)));
          break;
        }
        case "6":
          const name = await rl.question("please enter movie title: ");
          console.log(await searchByName(name));
          break;

        case "7":
          const genreSearch = await rl.question("please enter movie genre: ");
          console.log(await sortByGenre(genreSearch));
          break;

        case "8":
          console.log(await showStatistics());
          break;

        case "9":
          rl.close();
          console.log("Goodbuy");
          break;

        default:
          console.log("invalid choice");
          break;
      }
    } catch (err) {
      console.log(err.message);
    }
  }
}
menuAction();
