const form = document.getElementById("ageCalculator");
const userDay = document.getElementById("day");
const userMonth = document.getElementById("month");
const userYear = document.getElementById("year");

const resultDay = document.getElementById("days");
const resultMonth = document.getElementById("months");
const resultYear = document.getElementById("years");

//error messages
const emptyError = "This field is required";
const invalidError = "Must be a valid ";

const today = new Date();

const validateInputs = (day, month, year) => {
  let isValid = true;

  if (!userDay.value) {
    displayError(userDay, emptyError);
    isValid = false;
  } else if (day < 1 || day > 31) {
    displayError(userDay, invalidError + "day");
    isValid = false;
  } else if (day > new Date(year, month, 0).getDate()) {
    displayError(userDay, invalidError + "date");
    isValid = false;
  }else {
    clearError(userDay);
  }

  if (!userMonth.value) {
    displayError(userMonth, emptyError);
    isValid = false;
  } else if (month < 1 || month > 12) {
    displayError(userMonth, invalidError + "month");
    isValid = false;
  } else {
    clearError(userMonth);
  }

  if (!userYear.value) {
    displayError(userYear, emptyError);
    isValid = false;
  } else if (year < 1900 || year > today.getFullYear()) {
    displayError(userYear, "Must be in the past");
    isValid = false;
  } else {
    clearError(userYear);
  }

  return isValid;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const day = Number(userDay.value);
  const month = Number(userMonth.value);
  const year = Number(userYear.value);

  if (validateInputs(day, month, year)) {
    calculateAge(day, month, year);
  }
});

const displayError =  (inputElement, message) => {
  const element = inputElement.closest('.input-item');
  const small = element.querySelector(".errorText");
  const label = element.querySelector(".label");
  const input = element.querySelector(".input");

  small.textContent = message;
  small.classList.add('errors');
  label.classList.add('errors');
  input.classList.add('errors');
}

const clearError = (inputElement) => {
  const element = inputElement.closest('.input-item');
  const small = element.querySelector(".errorText");
  const label = element.querySelector(".label");
  const input = element.querySelector(".input");

  small.textContent = "";
  small.classList.remove('errors');
  label.classList.remove('errors');
  input.classList.remove('errors');
}

const calculateAge = (day, month, year) => {
  const todayDay = today.getDate();
  const todayMonth = today.getMonth() + 1;
  const todayYear = today.getFullYear();

  let ageDay = todayDay - day;
  let ageMonth = todayMonth - month;
  let ageYear = todayYear - year;

  if (ageDay < 0) {
    ageDay += new Date(todayYear, todayMonth, 0).getDate();
    ageMonth--;
  }

  if (ageMonth < 0) {
    ageMonth += 12;
    ageYear--;
  }

  resultDay.textContent = ageDay;
  resultMonth.textContent = ageMonth;
  resultYear.textContent = ageYear;
}
