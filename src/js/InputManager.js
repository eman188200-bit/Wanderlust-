export class InputManager {
  constructor() {
    this.userInput = {
      country: "",
      countryCode: "",
      city: "",
      year: 2026,
      latitude: null,
      longitude: null,
    };
  }

  setUserInput(country, countryCode, city, year, latin, long) {
    this.userInput.country = country;
    this.userInput.countryCode = countryCode;
    this.userInput.city = city;
    this.userInput.year = year;
    this.userInput.latitude = latin;
    this.userInput.longitude = long;
  }

  getUserInput() {
    return this.userInput;
  }

  clearUserInput() {
    this.userInput = {
      country: "",
      countryCode: "",
      city: "",
      year: 2026,
      latitude: null,
      longitude: null,
    };
  }
}
