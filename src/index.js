// const data = require("./test");
// import aaa from "./test.js";
// import sum from "./test.js";
import { password, diff, sum } from "./test.js";
// import _ from "lodash";
import { cloneDeep } from "lodash";
import "./style.css";
import { addHeader } from "./header/header.js";
import { addMain } from "./main/main.js";
import { h1Click } from "./header/listeners.js";

import todosArr from "./todos.json";

import image from "./image.png";

function addImage() {
  document.body.innerHTML += `<img src="${image}">`;
}

addImage();

function printData(data) {
  document.body.innerHTML += data;
}

// printData("<h1 class='hello'>Hello world</h1>");

const testFn = () => {
  console.log("Test");
};

testFn();

let a = 1;
let b = 2;

console.log(a);

console.log(1 === 1);

let c;

const obj = { a };

const d = 3;

let e = 4;
// for (index = 0; index < array.length; index++) {
//   const element = array[index];
// }

//...
// aaa(4, 5);

sum(3, 6);
diff(2, 7);
console.log(password);

const arr1 = [1, 2, 3, [4, 5]];
// const arr2 = _.cloneDeep(arr1);
const arr2 = cloneDeep(arr1);
arr1[3].push(6);
console.log(arr1);
console.log(arr2);

// console.log("Update webpack");

// data.sum(1, 4);
// data.diff(9, 7);
// console.log(data.password);

addHeader();
addMain();

document.querySelector(".header-h1").addEventListener("click", h1Click);

function printTodos() {
  todosArr.forEach((el) => console.log(el));
}

printTodos();

console.log("START");

console.log(444);
