import data from "./data.js";
import color from "./getData.js";
import sayHello, {sayBye} from "./greeting.js";
import sum from "./checkout.js";
import { number, ism, student, isGraduated } from "./script.js";

console.log("=====");



sayHello("Anvar");
sayBye("Sardor");
console.log(data);
console.log(color);
const result1 = sum(10, 15);
const result2 = sum(100, 220);
console.log(result1);
console.log(result2);

console.log(ism, number, student, isGraduated);