console.log("Hello World.");
console.log("Glynda " + "Surot");
console.log(4 + 2);
let div = 4 / 2;
console.log("4/2:", div);
let rem = 24 % 3;
console.log("24 % 3:", rem);
let rem2 = 7 % 3;
console.log("4 % 3:", rem2);
let str = "Glynda Surot";
console.log("Length of name: ", str.length);
let firstLetter = str.charAt(0);
console.log(`First letter of ${str}: ${firstLetter}`);
let secLetter = str.charAt(1);
console.log(`second letter of ${str}: ${secLetter}`);
let lastLetter = str.charAt(str.length - 1);
console.log(`Last letter of ${str}: ${lastLetter}`);

let fullname = "Glynda Surot";
console.log(fullname.toUpperCase());
console.log(fullname.toLowerCase());

let num1 = 10;
let num2 = 11;
console.log("num1:", num1);
console.log("num2:", num2);
console.log("Swap");
num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log(num1);
console.log(num2);

let word = "The quick test or log test two";
const arrStr = word.split(" ");
console.log(arrStr);
const search = "quick";
const iquick = arrStr.indexOf("quick");
console.log(`Index of ${search}: ${iquick}`);

const firstword = arrStr[0];
console.log("First word: " + firstword);
const lastw = arrStr[arrStr.length - 1];
console.log("Last Word: " + lastw);

const myStr = "The quick brown fox jumps fox again";
const ws = "brown";
const wordIndex = myStr.indexOf(ws);
console.log(wordIndex);
const fLetter1 = myStr.charAt(0);
const fLetter2 = myStr[0];
console.log(fLetter1);
console.log(fLetter2);
const lletter1 = myStr.slice(-1);
console.log(lletter1);
const lletter2 = myStr.charAt(myStr.length - 1);
console.log(lletter2);
const lletter3 = myStr[myStr.length - 1];
console.log(lletter3);
const arrWords = myStr.split(" ");
console.log(`Total number of words "${myStr}": ${arrWords.length}`);
const arrNames = ["Jane", "Fonda", "Aries"];
const arrName2 = ["Tess", "Bob", "Corie"];
for (let a of arrNames) console.log(a);
const copyOfArr = [...arrNames];
console.log("copy of array: ", copyOfArr);
const conArr = [...arrNames, ...arrName2];
console.log("concatinate of arrays: ", conArr);

console.log("Using padStart");
let creditCard = "1234567890123456";
const last4Digits = creditCard.slice(-4);
console.log(creditCard.length);
const pattern = last4Digits.padStart(creditCard.length, "⭐");
console.log(pattern);

console.log("Using padEnd");
let creditCard2 = "1234567890123456";
const first4Digits = creditCard2.slice(0, 4);
const cardPadEnd = first4Digits.padEnd(creditCard2.length, "⭐");
console.log(cardPadEnd);

let pic = "👩‍🦰";
let repeated = "";
console.log("repeat a word or char number of times");

// for (let i = 0; i < 6; i++) {
//   repeated = pic.repeat(i);
//   console.log(repeated);
// }
// console.log("using for loop to sum all numbers");

// const lotto = [2, 4, 5, 7, 8];
// let sum = 0;
// for (let i = 0; i < lotto.length; i++) {
//   sum += lotto[i];
// }
// console.log("Sum: ", sum);

// let temp = "";
// const myNumbers = [2, 4, 5, 7, 8];
// console.log("Using for loop");

// for (let i = 0; i < lotto.length; i++) {
//   temp = myNumbers[i] + " ";
//   console.log(temp);
// }
// myNumbers.forEach((n) => console.log(n));
// console.log("Using for of");
// for (let n of myNumbers) {
//   console.log(n);
// }

const arrNames3 = ["Tess", "Bob", "Corie"];
console.log("Using for of with index and items and entries function");
for (let [i, items] of arrNames3.entries()) {
  console.log(`${i + 1} ${items}`);
}
const wordToRepeat = "Manny ";
console.log(wordToRepeat.repeat(5));
console.log(`Finding the index of repeated word`);
const myStr4 = "The quick brown fox over fox at test";
const searchW = "fox";
const indFirst = myStr4.indexOf(searchW);
const secIndex = myStr4.indexOf(searchW, indFirst + 1);
console.log(
  `First index of ${searchW} is ${indFirst}, the second index of ${searchW} is at ${secIndex}`,
);
const searchWords = "Clean World Green World";
const strSplitArr = searchWords.split(" ");
const countWords = strSplitArr.length;
console.log(strSplitArr);
console.log(`Words count :  ${countWords}`);

let num = 5;

for (let i = 1; i < 6; i++) {
  console.log(`${num} * ${i} = ${num * i}`);
}
let i = 1;
console.log("Using whileloop");

while (i < 6) {
  console.log(num * i);
  i++;
}
console.log("getting even numbers");

const arrEven = [1, 4, 6, 3, 7, 44, 23, 5, 8];
let tempNum = 0;
for (let i = 0; i < arrEven.length; i++) {
  tempNum = arrEven[i];
  if (tempNum % 2 === 0) {
    console.log(tempNum);
  }
}
const myNums = 10;
console.log("Even numbers are: ");
for (let i = 1; i <= myNums; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
console.log("Using while loop to get even numbers");
let indexN = 1;
while (indexN <= myNums) {
  indexN++;
  if (indexN % 2 === 0) {
    console.log(indexN);
  }
}
console.log("Using while loop to get even numbers using plus 2");
let startn = 2;
while (startn <= myNums) {
  console.log(startn);
  startn += 2;
}

const arrn = [4, 2, 0, 4, 3];
const sum = arrn.reduce((a, c) => a + c, 0);
console.log("Sum:", sum);
console.log("Using for loop to sum");
let tems = 0;
for (let i = 0; i < arrn.length; i++) {
  tems += arrn[i];
}
console.log("AddedNumbers: ", tems);
num = 9;
const findNums = [3, 5, 1, 9, 6];
const foundNumber = findNums.find((n) => n === num);
console.log("Found the number: ", foundNumber);
console.log("Index:", findNums.indexOf(num));
findNums.forEach((n) => console.log(n));
const words = "The quick brown fox";
const myar = words.split(" ");
console.log(words);
console.log("Not yet reversed using join:");
console.log(myar.join(" "));
console.log("Printing an array using ...");
console.log(...myar);
console.log("Reversed:");
const revArr = myar.reverse().join(" ");
console.log(revArr);
console.log("using for loop");
let tempw = "";
let revw = "";
const names = "Barron has a car";
const myNames = names.split(" ");
for (let i = 0; i < myNames.length; i++) {
  tempw += myNames[i] + " ";
}
console.log(tempw);
let tempa = "";
console.log("Reversed using for lopp");
for (let i = myNames.length - 1; i >= 0; i--) {
  tempa += myNames[i] + " ";
}
console.log(tempa);
console.log("Using reverse() function");
console.log(myNames.reverse().join(" "));
