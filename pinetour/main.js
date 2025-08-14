const btn1 = document.querySelector("#btn1");
const btn2 = document.querySelector("#btn2");
const btn3 = document.querySelector("#btn3");
const btn4 = document.querySelector("#btn4");
let correctIndex;
let red = Math.floor(Math.random() * 200);
let green = Math.floor(Math.random() * 200);
let blue = Math.floor(Math.random() * 200);
let oddRed = red + 40;
let oddGreen = green + 40;
let oddBlue = blue + 40;
btn1.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
btn2.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
btn3.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
btn4.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
correctIndex = Math.floor(Math.random() * 4) + 1;
if (correctIndex === 1) {
  btn1.style.backgroundColor =
    "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
}
if (correctIndex === 2) {
  btn2.style.backgroundColor =
    "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
}
if (correctIndex === 3) {
  btn3.style.backgroundColor =
    "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
}
if (correctIndex === 4) {
  btn4.style.backgroundColor =
    "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
}
btn1.addEventListener("click", function () {
  if (correctIndex === 1) {
    red = Math.floor(Math.random() * 200);
    green = Math.floor(Math.random() * 200);
    blue = Math.floor(Math.random() * 200);
    oddRed = red + 40;
    oddGreen = green + 40;
    oddBlue = blue + 40;
    btn1.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn2.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn3.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn4.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    correctIndex = Math.floor(Math.random() * 4) + 1;
    if (correctIndex === 1)
      btn1.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 2)
      btn2.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 3)
      btn3.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 4)
      btn4.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
  } else console.log("wrong");
});
btn2.addEventListener("click", function () {
  if (correctIndex === 2) {
    red = Math.floor(Math.random() * 200);
    green = Math.floor(Math.random() * 200);
    blue = Math.floor(Math.random() * 200);
    oddRed = red + 40;
    oddGreen = green + 40;
    oddBlue = blue + 40;
    btn1.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn2.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn3.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn4.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    correctIndex = Math.floor(Math.random() * 4) + 1;
    if (correctIndex === 1)
      btn1.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 2)
      btn2.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 3)
      btn3.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 4)
      btn4.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
  } else console.log("wrong");
});
btn3.addEventListener("click", function () {
  if (correctIndex === 3) {
    red = Math.floor(Math.random() * 200);
    green = Math.floor(Math.random() * 200);
    blue = Math.floor(Math.random() * 200);
    oddRed = red + 40;
    oddGreen = green + 40;
    oddBlue = blue + 40;
    btn1.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn2.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn3.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn4.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    correctIndex = Math.floor(Math.random() * 4) + 1;
    if (correctIndex === 1)
      btn1.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 2)
      btn2.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 3)
      btn3.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 4)
      btn4.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
  } else console.log("wrong");
});
btn4.addEventListener("click", function () {
  if (correctIndex === 4) {
    red = Math.floor(Math.random() * 200);
    green = Math.floor(Math.random() * 200);
    blue = Math.floor(Math.random() * 200);
    oddRed = red + 40;
    oddGreen = green + 40;
    oddBlue = blue + 40;
    btn1.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn2.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn3.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    btn4.style.backgroundColor = "rgb(" + red + "," + green + "," + blue + ")";
    correctIndex = Math.floor(Math.random() * 4) + 1;
    if (correctIndex === 1)
      btn1.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 2)
      btn2.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 3)
      btn3.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
    if (correctIndex === 4)
      btn4.style.backgroundColor =
        "rgb(" + oddRed + "," + oddGreen + "," + oddBlue + ")";
  } else console.log("wrong");
}); 