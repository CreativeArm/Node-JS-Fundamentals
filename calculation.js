//add

const add = (a, b) => {
  return a + b;
};

//subsract

function sub(a, b) {
  return a - b;
}

//devide
function devide(a, b) {
  if (b == 0) {
    new Error("can not devide a number by zero");
  }
  return a / b;
}

//multiplication

function multiply(a, b) {
  return a * b;
}

module.exports = { add, multiply, sub, devide };
