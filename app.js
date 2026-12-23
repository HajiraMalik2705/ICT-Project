const workshops = [
  { id: "W1", title: "HTML Basics", category: "Web", fee: 500, capacity: 10, booked: 6 },
  { id: "W2", title: "CSS Layout", category: "Web", fee: 700, capacity: 12, booked: 12 },
  { id: "W3", title: "Bootstrap Start", category: "Web", fee: 800, capacity: 10, booked: 4 },
  { id: "W4", title: "Excel Skills", category: "Data", fee: 600, capacity: 15, booked: 5 },
  { id: "W5", title: "Access Basics", category: "Data", fee: 650, capacity: 12, booked: 9 },
  { id: "W6", title: "AI Literacy", category: "AI", fee: 400, capacity: 20, booked: 10 }
];

const tableBody = document.getElementById("workshopTableBody");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const bookingForm = document.getElementById("bookingForm");
const studentNameInput = document.getElementById("studentName");
const workshopSelect = document.getElementById("workshopSelect");
const seatQuantityInput = document.getElementById("seatQuantity");
const bookingResult = document.getElementById("bookingResult");

function getAvailableSeats(workshop) {
  return workshop.capacity - workshop.booked;
}

function showFeedback(type, message) {
  bookingResult.className = `alert alert-${type} mt-3`;
  bookingResult.textContent = message;
}

function renderTable(workshopList) {
  tableBody.innerHTML = "";

  if (workshopList.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="8" class="text-center text-muted py-3">
          No workshops match your search or category filter.
        </td>
      </tr>
    `;
    return;
  }

  workshopList.forEach((workshop) => {
    const available = getAvailableSeats(workshop);
    const isSoldOut = available === 0;

    const statusBadge = isSoldOut
      ? `<span class="badge bg-danger">Sold Out</span>`
      : `<span class="badge bg-success">Open</span>`;

    const row = document.createElement("tr");
    if (isSoldOut) {
      row.classList.add("table-light");
    }

    row.innerHTML = `
      <td><strong>${workshop.id}</strong></td>
      <td>${workshop.title}</td>
      <td>${workshop.category}</td>
      <td>${workshop.fee}</td>
      <td>${workshop.capacity}</td>
      <td>${workshop.booked}</td>
      <td>${available}</td>
      <td>${statusBadge}</td>
    `;

    tableBody.appendChild(row);
  });
}

function populateWorkshopDropdown() {
  workshopSelect.innerHTML = "";

  workshops.forEach((workshop) => {
    const available = getAvailableSeats(workshop);
    const statusText = available === 0 ? "Sold Out" : `${available} available`;

    const option = document.createElement("option");
    option.value = workshop.id;
    option.textContent = `${workshop.id} - ${workshop.title} (PKR ${workshop.fee} | ${statusText})`;
    workshopSelect.appendChild(option);
  });
}

function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredWorkshops = workshops.filter((workshop) => {
    const matchesTitle = workshop.title.toLowerCase().includes(searchTerm);
    const matchesCategory =
      selectedCategory === "All" || workshop.category === selectedCategory;

    return matchesTitle && matchesCategory;
  });

  renderTable(filteredWorkshops);
}

function handleBookingSubmit(event) {
  event.preventDefault();

  const participantName = studentNameInput.value.trim();
  const selectedWorkshopId = workshopSelect.value;
  const rawQuantity = seatQuantityInput.value.trim();
  const quantity = Number(rawQuantity);

  const selectedWorkshop = workshops.find((w) => w.id === selectedWorkshopId);

  if (!selectedWorkshop) {
    showFeedback("danger", "Booking rejected: Please select a valid workshop.");
    return;
  }

  const availableSeats = getAvailableSeats(selectedWorkshop);

  if (participantName === "") {
    showFeedback("danger", "Booking rejected: Participant name is required.");
    return;
  }

  if (rawQuantity === "" || !Number.isInteger(quantity) || quantity < 1) {
    showFeedback(
      "danger",
      "Booking rejected: Seat quantity must be a whole number of 1 or more."
    );
    return;
  }

  if (availableSeats === 0) {
    showFeedback(
      "danger",
      `Booking rejected: ${selectedWorkshop.id} (${selectedWorkshop.title}) is sold out (no seats available).`
    );
    return;
  }

  if (quantity > availableSeats) {
    showFeedback(
      "danger",
      `Booking rejected: Requested ${quantity} seats, which is above available seats (${availableSeats}) for ${selectedWorkshop.id}.`
    );
    return;
  }

  const totalFee = selectedWorkshop.fee * quantity;

  showFeedback(
    "success",
    `Booking Accepted (Demo) — Participant: ${participantName} | Workshop: ${selectedWorkshop.id} (${selectedWorkshop.title}) | Quantity: ${quantity} | Total Fee: PKR ${totalFee}`
  );
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

resetFiltersBtn.addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "All";
  renderTable(workshops);
});

bookingForm.addEventListener("submit", handleBookingSubmit);

renderTable(workshops);
populateWorkshopDropdown();