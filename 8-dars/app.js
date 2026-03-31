//selector
// const sarlavha = document.getElementById("sarlavha");

// const themes = document.getElementsByClassName("mavzu"); //html collection. array methodlar ishlamaydi.

// const selectWays = document.querySelectorAll("usul"); //html node list. array methodlar ishlaydi.

// console.log(sarlavha);
// console.log(themes);
// console.log(selectWays);
// themes.forEach((mavzu) => {
// console.log(mavzu);
//})

// selectWays.forEach((way) => {
//   console.log(way);
// });

//ozgarishlar

// const title = document.querySelector(".title");
// title.textContent = "<mark> yangi sarlavha</mark>";
// title.innerHTML = "<mark> yangi sarlavha</mark>";

// const input = document.querySelector("input");
// const students = document.querySelector("#students");

// function addStudent() {
// if (input.value == "") {
//     input.style.border = "1px solid red"
//     return;
// }

//   const li = document.createElement("li");
//   li.textContent = input.value;
//   students.appendChild(li);
//   // students.prepend(li);
//   input.value = "";
//    input.style.border = "1px solid black";
//    li.ondblclick = () => {
//     li.remove();
//    }
// }
// students.addEventListener("dblclick", (e) => {
//     if (e.target.nodeName == "LI") {
//         e.target.remove();
//     }
// });