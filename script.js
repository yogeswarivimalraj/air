document.querySelectorAll(".pc-heart").forEach(heart => {
  heart.addEventListener("click", () => {
    heart.textContent = heart.textContent === "♡" ? "♥" : "♡";
    heart.style.color = "red";
  });
});

document.querySelectorAll(".faq-question").forEach(item => {
  item.addEventListener("click", () => {
    item.parentElement.classList.toggle("active");
  });
});

const toggle = document.getElementById("filterToggle");
const panel = document.getElementById("filterPanel");

toggle.addEventListener("click", () => {
  panel.classList.toggle("active");
});


function togglePayment() {
  const box = document.getElementById("paymentBox");
  const arrow = document.getElementById("arrow");

  if (box.style.display === "block") {
    box.style.display = "none";
    arrow.textContent = "⌄";
  } else {
    box.style.display = "block";
    arrow.textContent = "⌃";
  }
}

document.querySelector(".ap-contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message Sent Successfully!");
});
