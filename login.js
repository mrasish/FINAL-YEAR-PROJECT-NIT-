let currentType = "";

const popupMsg = document.getElementById("popupMsg");

let popupTimer;

function showPopup(message, type = "error") {
  popupMsg.innerHTML =
    message +
    ' <span onclick="closePopup()" style="cursor:pointer;font-weight:bold;margin-left:10px;">✖</span>';

  // reset classes
  popupMsg.className = "popup-msg " + type;

  // IMPORTANT: add show class
  popupMsg.classList.add("show");

  // auto close after 2 seconds
  clearTimeout(popupTimer);
  popupTimer = setTimeout(closePopup, 2000);
}

function closePopup() {
  popupMsg.classList.remove("show");
}

function login() {
  const email = emailInput().value.trim();
  const pass = passwordInput().value.trim();
  const remember = document.getElementById("rememberMe").checked;

  const savedUser = JSON.parse(localStorage.getItem("admin"));

  if (!email || !pass) {
    showPopup("Please enter ID & Password", "error");
    return;
  }

  if (!savedUser || savedUser.email !== email || savedUser.password !== pass) {
    showPopup("Wrong ID or Password", "error");
    return;
  }

  // SAVE REMEMBER STATUS
  if (remember) {
    localStorage.setItem("remember", "yes");
  } else {
    localStorage.removeItem("remember");
  }

  showPopup("Login Successful", "success");

  setTimeout(() => {
    window.location.href = "mybooking.html";
  }, 1000);
}

//  new SIGNUP code
function showSignup() {
  // hide login fields
  document.getElementById("authTitle").style.display = "none";
  document.getElementById("email").style.display = "none";
  document.getElementById("password").style.display = "none";
  document.querySelector(".toggle-eye").style.display = "none";
  document.querySelector(".remember").style.display = "none";
  document.querySelector(".auth-box button").style.display = "none";
  document.querySelector(".auth-links").style.display = "none";

  // show new signup UI
  document.getElementById("signupBox").style.display = "block";
}


function signup() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const pass = document.getElementById("signupPassword").value;

  if (!name || !email || !pass) {
    showPopup("Fill all fields", "error");
    return;
  }

  localStorage.setItem("admin", JSON.stringify({ email, password: pass }));
  showPopup("Signup Successful", "success");
  location.reload();
}

// new forget password code
let forgotAdminEmail = "";

// STEP 1 OPEN
function showForgot() {
  // hide login fields
  document.getElementById("email").style.display = "none";
  document.getElementById("password").style.display = "none";
  document.querySelector(".toggle-eye").style.display = "none";
  document.querySelector(".remember").style.display = "none";
  document.querySelector(".auth-box button").style.display = "none";
  document.querySelector(".auth-links").style.display = "none";
  document.getElementById("authTitle").style.display = "none";

  document.getElementById("forgotStep1").style.display = "block";
}
function forgotContinue() {
  const email = document
    .getElementById("forgotEmail")
    .value.trim()
    .toLowerCase();

  const adminData = localStorage.getItem("admin");

  if (!email) {
    showPopup("Enter email", "error");
    return;
  }

  if (!adminData) {
    showPopup("No account found. Please signup first.", "error");
    return;
  }

  const admin = JSON.parse(adminData);

  if (!admin.email || admin.email.trim().toLowerCase() !== email) {
    showPopup("Email not found", "error");
    return;
  }

  forgotAdminEmail = email;

  document.getElementById("forgotStep1").style.display = "none";
  document.getElementById("forgotStep2").style.display = "block";
}
// STEP 2 CHANGE PASSWORD
function changePassword() {
  const pass1 = document.getElementById("newPassword").value;
  const pass2 = document.getElementById("confirmPassword").value;

  if (!pass1 || !pass2) {
    showPopup("Fill all fields", "error");
    return;
  }

  if (pass1 !== pass2) {
    showPopup("Passwords do not match", "error");
    return;
  }

  const admin = JSON.parse(localStorage.getItem("admin"));
  admin.password = pass1;
  localStorage.setItem("admin", JSON.stringify(admin));

  showPopup("Password Updated Successfully", "success");

  setTimeout(() => location.reload(), 1500);
}
// new forget password code

// HELPERS
function emailInput() {
  return document.getElementById("email");
}
function passwordInput() {
  return document.getElementById("password");
}

function logout() {
  location.reload();
}

function togglePassword() {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
}
// AUTO LOAD SAVED LOGIN
window.onload = function () {
  const savedUser = JSON.parse(localStorage.getItem("admin"));
  const remember = localStorage.getItem("remember");

  if (savedUser && remember === "yes") {
    document.getElementById("email").value = savedUser.email;
    document.getElementById("password").value = savedUser.password;
    document.getElementById("rememberMe").checked = true;
  }
};
