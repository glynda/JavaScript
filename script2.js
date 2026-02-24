let age = 17;
switch (true) {
  case age >= 18: {
    console.log("Eligible to vote");
    break;
  }
  case age < 18: {
    console.log("Not elible to vote");
    break;
  }
  default: {
    console.log("Check you are eligble to vote");
    break;
  }
}

let day = 2;
switch (day) {
  case 1: {
    day = "Monday";
    console.log(day);
    break;
  }
  case 2: {
    day = "Tuesday";
    console.log(day);
    break;
  }
  case 3: {
    day = "Wednesday";
    console.log(day);
    break;
  }
}
const strArr1 = "Hello World";

let counter = 0;
for (let i = 0; i < strArr1.length; i++) {
  let letter = strArr1.charAt(i).toLowerCase();
  if (
    letter === "a" ||
    letter === "e" ||
    letter === "i" ||
    letter === "o" ||
    letter === "u"
  ) {
    console.log(letter);
    counter++;
  }
}

console.log(`'${strArr1}' has ${counter} vowels`);

const isPrime = (n) => {
  if (n % 2 === 0 || n % 3 === 0 || n < 1) {
    console.log("Not Prime number");
  } else console.log("Prime number");
};

isPrime(17);

const isLeapYear = (year) => {
  if (year % 4 === 0) return "Leap year";
  else return "Not leap year";
};
console.log(isLeapYear(2035));

const isSquare = (n) => n * n;

console.log(isSquare(6));
