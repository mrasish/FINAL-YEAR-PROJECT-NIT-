function toggleMenu() {
  const nav = document.getElementById("navMenu");
  const toggle = document.getElementById("menuToggle");

  nav.classList.toggle("show");

  if (nav.classList.contains("show")) {
    toggle.innerHTML = "✖";
  } else {
    toggle.innerHTML = "☰";
  }
}
function logout() {
  window.location.href = "login.html";
}
window.addEventListener("load", () => {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  const container = document.querySelector(".container");

  if (bookings.length === 0) {
    container.innerHTML = `<h2>No Bookings Found</h2>`;
    return;
  }

  container.innerHTML = "";

  bookings.forEach((data, index) => {
    const card = document.createElement("div");
    card.classList.add("booking-card");

    card.innerHTML = `
      <div class="card-header">
        <div>
          <h2>Booking ID: ${data.bookingId}</h2>
          <p>Stall #${data.stallNo}</p>
        </div>
        <span class="delete-btn" onclick="deleteBooking(${index})">❌</span>
      </div>

      <span class="status">${data.status}</span>

      <div class="details">
        <p><strong>Stall:</strong> ${data.stall}</p>
        <p><strong>Duration:</strong> ${data.duration}</p>
        <p><strong>Category:</strong> ${data.category}</p>
      </div>

      <div class="company">
        <p><strong>Company:</strong> ${data.company}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Contact:</strong> ${data.person}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
      </div>

      <div class="footer">
        <h2>₹${data.amount}</h2>
      </div>
    `;

    container.appendChild(card);
  });
});

function deleteBooking(index) {
  if (!confirm("Are you sure you want to delete this booking?")) return;

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  // remove selected booking
  bookings.splice(index, 1);

  // save updated list
  localStorage.setItem("bookings", JSON.stringify(bookings));

  // reload page
  location.reload();
}

document
  .getElementById("downloadBtn")
  .addEventListener("click", downloadReceipt);

function downloadReceipt() {
  const receiptContent = `
  Bhubaneswar Book Fair 2026
  ----------------------------
  Booking ID: BBF1775305605117
  Stall: S462

  Stall Type: Standard Stall
  Duration: April 20-24, 2026 (5 Days)
  Location: Exhibition Ground

  Company Name: Demo Company
  Email: demo@gmail.com
  Contact: Asish

  Amount Paid: ₹25,000

  Status: Payment Completed
  ----------------------------
  Thank you for your booking!
  `;

  const blob = new Blob([receiptContent], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "receipt.txt"; // file name

  link.click();
}
document.getElementById("logoutBtn").addEventListener("click", function () {

  sessionStorage.clear();

  // Redirect to Home page
  window.location.href = "index.html"; // change if your home file name is different
});
