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
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category");
const table = document.getElementById("tableData");

searchInput.addEventListener("keyup", filterData);
categoryFilter.addEventListener("change", filterData);

function filterData() {
  const search = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const rows = table.getElementsByTagName("tr");

  for (let i = 0; i < rows.length; i++) {
    const cols = rows[i].getElementsByTagName("td");
    if (cols.length === 0) continue;

    // 🔍 SEARCH MATCH
    let matchSearch = false;
    for (let j = 0; j < cols.length; j++) {
      if (cols[j].innerText.toLowerCase().includes(search)) {
        matchSearch = true;
        break;
      }
    }

    // 📂 CATEGORY MATCH (FIXED WITH MAPPING)
    const rowCategory = cols[3].innerText.toLowerCase();

    let matchCategory = false;

    if (selectedCategory === "all") {
      matchCategory = true;
    } else if (
      selectedCategory === "fiction" &&
      rowCategory.includes("fiction")
    ) {
      matchCategory = true;
    } else if (
      selectedCategory === "nonfiction" &&
      rowCategory.includes("non")
    ) {
      matchCategory = true;
    } else if (
      selectedCategory === "academic" &&
      rowCategory.includes("academic")
    ) {
      matchCategory = true;
    } else if (
      selectedCategory === "children" &&
      rowCategory.includes("children")
    ) {
      matchCategory = true;
    } else if (
      selectedCategory === "regional" &&
      rowCategory.includes("regional")
    ) {
      matchCategory = true;
    } else if (selectedCategory === "comic" && rowCategory.includes("comic")) {
      matchCategory = true;
    } else if (
      selectedCategory === "religious" &&
      rowCategory.includes("religious")
    ) {
      matchCategory = true;
    } else if (selectedCategory === "mixed" && rowCategory.includes("mixed")) {
      matchCategory = true;
    }

    // ✅ FINAL SHOW/HIDE
    if (matchSearch && matchCategory) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
}


function convertStall(s) {
  if (!s) return "";

  s = s.toString().trim().toUpperCase();

  let num = parseInt(s.replace(/[^0-9]/g, ""));

  if (isNaN(num)) return "";

  // 🔥 FIX S0
  if (num === 0) num = 1;

  if (num >= 1 && num <= 8) return "A" + num;
  if (num <= 16) return "B" + (num - 8);
  if (num <= 24) return "C" + (num - 16);
  if (num <= 32) return "D" + (num - 24);

  return "";
}
window.addEventListener("load", () => {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  const TOTAL_STALLS = 500;

  const totalEl = document.querySelector(".blue h2");
  const bookedEl = document.querySelector(".green h2");
  const availableEl = document.querySelector(".orange h2");
  const revenueEl = document.querySelector(".red h2");

  // ✅ COUNT
  const bookedCount = bookings.length;
  const availableCount = TOTAL_STALLS - bookedCount;

  // ✅ TOTAL REVENUE
  let totalRevenue = 0;
  bookings.forEach((b) => {
    totalRevenue += Number(b.amount) || 0;
  });

  // ✅ UPDATE UI
  totalEl.innerText = TOTAL_STALLS;
  bookedEl.innerText = bookedCount;
  availableEl.innerText = availableCount;
  revenueEl.innerText = "₹" + totalRevenue.toLocaleString();

  // ================= TABLE =================
  const table = document.getElementById("tableData");
  table.innerHTML = "";

  bookings.forEach((data) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td data-label="Stall">${data.stallNo}</td>
      <td data-label="Company">${data.company}</td>
      <td data-label="Contact">${data.phone}</td>
      <td data-label="Category">${data.category}</td>
      <td data-label="Type">${data.stall}</td>
      <td class="price" data-label="Amount">₹${data.amount}</td>
    `;

    table.appendChild(row);
  });
  // ================= STALL COLOR + STATUS =================
  const boxes = document.querySelectorAll(".grid div");

  boxes.forEach((box) => {
    const stallNumber = box.innerText.trim();

    // const isBooked = bookings.some((b) => {
    //   const converted = convertStall(b.stallNo);
    //   return converted === stallNumber.trim().toUpperCase();
    // });
    const isBooked = bookings.some((b) => {
      const converted = convertStall(b.stallNo);

      console.log(
        "Booking:",
        b.stallNo,
        "→",
        converted,
        "Compare with:",
        stallNumber,
      );

      return converted === stallNumber.toUpperCase();
    });

    if (isBooked) {
      box.style.background = "red"; // 🔴 booked
      box.style.color = "white";
    } else {
      box.style.background = "green"; // 🟢 available
      box.style.color = "white";
    }

    // ================= CLICK FUNCTION =================
    box.addEventListener("click", () => {
      searchInput.value = stallNumber; // put stall in search
      filterData(); // filter table
    });
  });
  // ===== ANIMATION (MOVE HERE) =====
  const elements = document.querySelectorAll(".fade-up");

  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("show");
    }, index * 150);
  });
});

document.getElementById("logoutBtn").addEventListener("click", function () {
  // Optional: clear any stored data (if you use login system)
  localStorage.clear();
  sessionStorage.clear();

  // Redirect to Home page
  window.location.href = "index.html"; // change if your home file name is different
});
function confirmBooking() {
  // ✅ STEP 1: GET VALUE
  const stallInput = document
    .getElementById("stallNo")
    .value.trim()
    .toUpperCase();

  // ✅ STEP 2: VALIDATION
  const num = parseInt(stallInput.replace(/[^0-9]/g, ""));

  if (isNaN(num) || num < 1 || num > 32) {
    alert("❌ Invalid Stall Number! Please enter S1 to S32");
    return; // 🚨 STOP FUNCTION HERE
  }
  const booking = {
    bookingId: "BBF" + Date.now(),
    // stallNo: document.getElementById("stallNo").value,
    stallNo: document.getElementById("stallNo").value.trim().toUpperCase(),
    stall: document.getElementById("stallType").value,
    duration: document.getElementById("duration").value,
    category: document.getElementById("category").value,
    company: document.getElementById("company").value,
    email: document.getElementById("email").value,
    person: document.getElementById("person").value,
    phone: document.getElementById("phone").value,
    amount: document.getElementById("amount").value,
    status: "Payment Completed",
  };

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.push(booking);

  localStorage.setItem("bookings", JSON.stringify(bookings));

  alert("Booking Successful!");

  // redirect
  window.location.href = "mybooking.html";
}
