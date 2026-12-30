function titleValidation(title) {
  return title.trim() !== "";
}

function yearValidation(year) {
  return (
    Number.isInteger(year) && 
    year > 1900 && 
    year <= new Date().getFullYear()
  );
}


function ratingValidation(rating) {
  const value = Number(rating);

  return (
    rating.trim() !== "" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 10
  );
}

export { titleValidation, yearValidation, ratingValidation };