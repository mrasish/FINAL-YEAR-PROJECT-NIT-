// ================= JS (script.js) =================
document.querySelectorAll(".stall-content button").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Stall Selected!");
  });
});
function selectStall(type) {
  alert(type + " Stall Selected!");
}

function selectStall(name, price) {
  
  document.querySelector(".container").style.display = "none";
  document.getElementById("formBox").style.display = "block";

  document.getElementById("stallName").innerText = name;
  document.getElementById("stallPrice").innerText = price;

  window.scrollTo({
    top: document.getElementById("formBox").offsetTop - 50,
    behavior: "smooth",
  });
}

function proceedPayment() {
  // hide form
  document.getElementById("formBox").style.display = "none";

  // show success popup
  document.getElementById("successBox").style.display = "block";
}
function proceedPayment() {
  let isValid = true;

  // get all fields
  const fields = [
    { id: "company", message: "Company name required" },
    { id: "person", message: "Name required" },
    { id: "email", message: "Email required" },
    { id: "phone", message: "Phone required" },
    { id: "category", message: "Select category" },
    { id: "duration", message: "Select duration" },
  ];

  fields.forEach((field) => {
    const input = document.getElementById(field.id);
    const error = input.parentElement.querySelector(".error-text");

    // reset
    error.innerText = "";
    input.classList.remove("input-error");

    if (!input.value.trim()) {
      error.innerText = field.message;
      input.classList.add("input-error");
      isValid = false;
    }
  });

  // email validation
  const email = document.getElementById("email");
  const emailError = email.parentElement.querySelector(".error-text");
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (email.value && !email.value.match(emailPattern)) {
    emailError.innerText = "Invalid email";
    email.classList.add("input-error");
    isValid = false;
  }

  // phone validation
  const phone = document.getElementById("phone");
  const phoneError = phone.parentElement.querySelector(".error-text");

  if (phone.value && phone.value.length < 10) {
    phoneError.innerText = "Invalid phone number";
    phone.classList.add("input-error");
    isValid = false;
  }

  // if valid → success
  if (isValid) {
    document.getElementById("formBox").style.display = "none";
    document.getElementById("successBox").style.display = "block";
  }
}

// Grab all inputs and selects
const formBox = document.getElementById("formBox");
const inputs = formBox.querySelectorAll("input, select");

function proceedPayment() {
  let formValid = true;

  inputs.forEach((input) => {
    const errorText = input.nextElementSibling; // small element
    if (!input.value.trim()) {
      // If empty, show error
      errorText.textContent = `${getFieldName(input)} is required`;
      input.classList.add("error-input");
      formValid = false;
    } else {
      // If filled, remove error
      errorText.textContent = "";
      input.classList.remove("error-input");
    }
  });

  if (formValid) {
    document.getElementById("successBox").style.display = "block";
    document.getElementById("errorMsg").textContent = "";
    // Here you can call your payment process
  } else {
    document.getElementById("successBox").style.display = "none";
    document.getElementById("errorMsg").textContent = "";
  }
}

// Select step circles
const steps = document.querySelectorAll(".steps .circle");
const lines = document.querySelectorAll(".steps .line");

// Step 1 → select stall
function saveBooking(data) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(data);
  localStorage.setItem("bookings", JSON.stringify(bookings));
}

function selectStall(name, price) {
 
  document.querySelector(".container").style.display = "none";

  document.getElementById("formBox").style.display = "block";

 
  document.getElementById("stallName").innerText = name;
  document.getElementById("stallPrice").innerText = price;

  
  window.scrollTo({
    top: document.getElementById("formBox").offsetTop - 50,
    behavior: "smooth",
  });


  steps[0].classList.add("active");
  lines[0].classList.add("active");
  steps[1].classList.add("active");
}

// Step 3 → proceed to payment
function proceedPayment() {
  let formValid = true;

  const inputs = document.querySelectorAll("#formBox input, #formBox select");

  inputs.forEach((input) => {
    const errorText = input.nextElementSibling;
    if (!input.value.trim()) {
      errorText.textContent = `${getFieldName(input)} is required`;
      input.classList.add("error-input");
      formValid = false;
    } else {
      errorText.textContent = "";
      input.classList.remove("error-input");
    }
  });

  if (formValid) {
    // Hide form
    document.getElementById("formBox").style.display = "none";
    // Show success box
    document.getElementById("successBox").style.display = "block";

    // **Step 3 active**
    steps[2].classList.add("active");
    lines[1].classList.add("active");
  } else {
    document.getElementById("successBox").style.display = "none";
  }
}

// Real-time validation for clearing error
document
  .querySelectorAll("#formBox input, #formBox select")
  .forEach((input) => {
    input.addEventListener("input", () => {
      const errorText = input.nextElementSibling;
      if (input.value.trim()) {
        errorText.textContent = "";
        input.classList.remove("error-input");
      }
    });
  });

function getFieldName(input) {
  switch (input.id) {
    case "company":
      return "Company/Organization Name";
    case "person":
      return "Contact Person Name";
    case "email":
      return "Email Address";
    case "phone":
      return "Phone Number";
    case "category":
      return "Book Category";
    case "duration":
      return "Duration";
    default:
      return "This field";
  }
}

// OPEN PAYMENT PAGE
function proceedPayment() {
  let valid = true;

  const inputs = document.querySelectorAll("#formBox input, #formBox select");

  inputs.forEach((input) => {
    const errorText = input.nextElementSibling;

    if (!input.value.trim()) {
      errorText.textContent = "This field is required";
      input.classList.add("input-error");
      valid = false;
    } else {
      errorText.textContent = "";
      input.classList.remove("input-error");
    }
  });

  if (!valid) return;

  // SET SUMMARY DATA
  document.getElementById("summaryCompany").innerText =
    document.getElementById("company").value;
  document.getElementById("summaryStall").innerText =
    document.getElementById("stallName").innerText;
  document.getElementById("summaryDuration").innerText =
    document.getElementById("duration").value;
  document.getElementById("summaryCategory").innerText =
    document.getElementById("category").value;
  document.getElementById("summaryPrice").innerText =
    document.getElementById("stallPrice").innerText;

  // SWITCH SCREEN
  document.getElementById("formBox").style.display = "none";
  document.getElementById("paymentBox").style.display = "block";
}

// BACK BUTTON
function goBack() {
  document.getElementById("paymentBox").style.display = "none";
  document.getElementById("formBox").style.display = "block";
}

function completePayment() {
  let valid = true;

  const fields = [
    { id: "cardNumber", msg: "Card number required" },
    { id: "expiry", msg: "Expiry required" },
    { id: "cvv", msg: "CVV required" },
    { id: "cardName", msg: "Name required" },
  ];

  fields.forEach((field) => {
    const input = document.getElementById(field.id);
    const error = input.nextElementSibling;

    if (!input.value.trim()) {
      error.textContent = field.msg;
      input.classList.add("input-error");
      valid = false;
    } else {
      error.textContent = "";
      input.classList.remove("input-error");
    }
  });

  if (!valid) return;

  // ✅ CREATE BOOKING OBJECT
  const bookingData = {
    bookingId: "BBF-" + Math.floor(Math.random() * 100000),
    stallNo: "S-" + Math.floor(Math.random() * 50),
    company: document.getElementById("company").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    person: document.getElementById("person").value,
    category: document.getElementById("category").value,
    duration: document.getElementById("duration").value,
    stall: document.getElementById("stallName").innerText,
    // amount: document.getElementById("stallPrice").innerText,
    amount: Number(document.getElementById("stallPrice").innerText.replace(/[^0-9]/g, "")),
    status: "Payment Completed",
  };

  // ✅ GET OLD BOOKINGS
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  // ✅ ADD NEW BOOKING
  bookings.push(bookingData);

  // ✅ SAVE BACK
  localStorage.setItem("bookings", JSON.stringify(bookings));

  // UI CHANGE
  document.getElementById("paymentBox").style.display = "none";
  document.getElementById("successBox").style.display = "block";

  steps[2].classList.add("active");
  lines[1].classList.add("active");
}

// LIVE ERROR REMOVE
document.querySelectorAll("#paymentBox input").forEach((input) => {
  input.addEventListener("input", () => {
    if (input.value.trim()) {
      input.classList.remove("input-error");
      input.nextElementSibling.textContent = "";
    }
  });
});

//
function bookAgain() {
  location.reload(); // go back to first page
}

function downloadReceipt() {
  window.print(); // simple download
}
window.addEventListener("load", () => {
  const elements = document.querySelectorAll(".animate");

  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("show");
    }, index * 150); // stagger effect
  });
});
function goToLogin() {
  window.location.href = "login.html";
}

function toggleMenu() {
  const nav = document.getElementById("navMenu");
  nav.classList.toggle("show");
}
