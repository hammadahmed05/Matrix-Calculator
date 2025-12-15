const size = 2;

function createMatrix(id) {
  const container = document.getElementById(id);
  container.innerHTML = "";
  for (let i = 0; i < size * size; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.value = 0;

    // cute bounce on focus
    input.addEventListener("focus", () => {
      input.style.transform = "scale(1.1)";
    });
    input.addEventListener("blur", () => {
      input.style.transform = "scale(1)";
    });

    container.appendChild(input);
  }
}

createMatrix("A");
createMatrix("B");
createMatrix("result");

function getMatrix(id) {
  return [...document.querySelectorAll(`#${id} input`)]
    .map(i => Number(i.value));
}

function setResult(values) {
  const r = document.querySelectorAll("#result input");
  r.forEach((box, i) => {
    box.value = values[i] ?? "";
    box.style.animation = "pop 0.4s ease";
  });
}

function add() {
  const A = getMatrix("A");
  const B = getMatrix("B");
  setResult(A.map((v, i) => v + B[i]));
  showMessage("➕ Added with love");
}

function subtract() {
  const A = getMatrix("A");
  const B = getMatrix("B");
  setResult(A.map((v, i) => v - B[i]));
  showMessage("➖ Subtracted gently");
}

function multiply() {
  const [a,b,c,d] = getMatrix("A");
  const [e,f,g,h] = getMatrix("B");

  setResult([
    a*e + b*g,
    a*f + b*h,
    c*e + d*g,
    c*f + d*h
  ]);

  showMessage("✖ Matrix magic done");
}

function transpose() {
  const [a,b,c,d] = getMatrix("A");
  setResult([a,c,b,d]);
  showMessage("🔁 Transposed neatly");
}

function determinant() {
  const [a,b,c,d] = getMatrix("A");
  const det = a*d - b*c;
  showMessage(`🧠 Determinant = ${det}`);
}

function clearAll() {
  document.querySelectorAll("input").forEach(i => i.value = 0);
  showMessage("🧹 All clean!");
}

function showMessage(text) {
  const extra = document.getElementById("extra");
  extra.innerText = text;
  extra.style.opacity = "1";
  extra.style.animation = "fade 0.6s ease";
}
