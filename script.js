const buttons = document.querySelectorAll(".buttons button");
const displayInput = document.getElementById("mathDisplay");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    if (value === "C") {
      displayInput.value = "";
    } else if (value === "=") {
      displayInput.value = eval(displayInput.value);
    } else {
      displayInput.value += value;
    }
  });
});
