const axios = require("axios").create({
  baseURL: "https://boil.herokuapp.com",
  headers: { "Content-Type": "application/json" }
});
const state = require("../GlobalState");
