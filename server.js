const fs = require("fs");
const http = require("http");
const chalk = require("chalk");
// import { add, multiply } from "./math.js";
const math = require("./math.js");

// 1 Core Module

fs.readFile("example.txt", "utf8", (err, data) => {
  if (err) {
    console.log(err);
  } else {
    console.log(data);
  }
});

// testing Local Math Module

console.log(math.add(5, 10));
console.log(math.multiply(5, 10));

// Testing Third Party Module Chalk

console.log(chalk.blue("This text is red"));
