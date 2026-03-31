const input = document.querySelector("input");
const book = document.querySelector("#book");

function addbook() {
  if (input.value == "") {
    input.style.border = "2px solid red";
    return;
  }

  const li = document.createElement("li");
  li.textContent = input.value;
  book.appendChild(li);

  input.value = "";
  input.style.border = "1px solid black";
  li.ondblclick = () => {
    li.remove();
  };
}

book.addEventListener("dblclick", (e) => {
  if (e.target.nodeName == "LI") {
    e.target.remove();
  }
});
