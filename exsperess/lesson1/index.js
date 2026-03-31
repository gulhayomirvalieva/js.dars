"use strict";
require("dotenv").config();

console.log(process.env.GULHAYO);
let filname = process.mainModule.filename;
let newsplitrout = filname.split("/");
let path = newsplitrout.at(newsplitrout.length - 2);
let gulhayo = process.env.gulhayo;
console.log(gulhayo);

if (path == "lesson1") {
  console.log("hello");
} else {
  console.log("bye");
}
console.log(path);

