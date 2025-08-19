function appendValue(value) {
  let display = document.getElementById("display");
  if (display.value === "0") {
    display.value = value; // Replace initial 0
  } else {
    display.value += value;
  }
}

function calculateResult() {
  try {
    let display = document.getElementById("display");
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}
