let student1 = {
  name: "Amos",
  courseA: 20,
  courseB: 30,
  courseC: 90,
  courseD: 100,
};

const checkResult = (name, courseA, courseB, courseC, courseD) => {
  let averageScore = (courseA + courseB + courseC + courseD) / 4;
  if (averageScore >= 50) {
    console.log(
      `I ${name}, your average score is ${averageScore} and you PASSED`
    );
  } else
    console.log(
      `I ${name}, your average score is ${averageScore} and you Failed!`
    );
};

checkResult("Amos", 80, 10, 70, 100);
