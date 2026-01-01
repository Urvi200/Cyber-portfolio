// Typing effect
const text = document.querySelector(".typing");
const content = text.innerText;
text.innerText = "";

let i = 0;
function typeEffect() {
  if (i < content.length) {
    text.innerText += content.charAt(i);
    i++;
    setTimeout(typeEffect, 60);
  }
}
typeEffect();