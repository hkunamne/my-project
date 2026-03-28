let events = [
  { id: 1, title: "Music Night", category: "Music", date: "Apr 15, 2026", price: 150, seats: 200 },
  { id: 2, title: "Tech Conference", category: "Technology", date: "Apr 20, 2026", price: 75, seats: 150 },
  { id: 3, title: "Food Festival", category: "Food", date: "May 1, 2026", price: 120, seats: 75 },
  { id: 4, title: "Startup Meetup", category: "Technology", date: "May 10, 2026", price: 75, seats: 120 }
];

let bookings = [];
let totalRevenue = 0;


const eventList = document.getElementById("event-list");
const bookingRecords = document.getElementById("booking-records");

function renderEvents() {
  eventList.innerHTML = "";

  events.forEach(event => {
    const card = document.createElement("div");
    card.className = "event-card";

    card.innerHTML = `
      <h3>${event.title}</h3>
      <p>${event.date}</p>
      <p>${event.category}</p>
      <p>${event.seats} seats left</p>
      <p>$${event.price}</p>
      <button class="book-btn" onclick="bookEvent(${event.id})">Book Now</button>
    `;
    eventList.appendChild(card);
  });

  updateStats();
}

function bookEvent(eventId) {
  const event = events.find(e => e.id === eventId);

  if (event.seats <= 0) return showToast("Seats unavailable!");

  event.seats--;
  totalRevenue += event.price;

  const booking = {
    id: "BK-" + Math.floor(Math.random() * 9000 + 1000),
    event: event.title,
    price: event.price
  };

  bookings.push(booking);
  renderBookings();
  renderEvents();

  showToast(`Booking confirmed: ${booking.id}`);
}

function renderBookings() {
  bookingRecords.innerHTML = "";

  bookings.forEach(b => {
    const el = document.createElement("div");
    el.className = "record-item";

    el.innerHTML = `
      ${b.id} — ${b.event} — $${b.price}
      <span class="delete" onclick="deleteRecord('${b.id}')">✖</span>
    `;

    bookingRecords.appendChild(el);
  });
}


function deleteRecord(bookingId) {


  const booking = bookings.find(b => b.id === bookingId);
  if (!booking) return;


  const event = events.find(e => e.title === booking.event);
  if (event) event.seats++;

  totalRevenue -= booking.price;


  bookings = bookings.filter(b => b.id !== bookingId);

  renderBookings();
  renderEvents();
  updateStats();

  showToast(`Booking cancelled: ${bookingId}`);
}


function updateStats() {
  document.getElementById("stat-events").innerText = events.length;
  document.getElementById("stat-bookings").innerText = bookings.length;
  document.getElementById("stat-seats").innerText = bookings.length;
  document.getElementById("stat-revenue").innerText = "$" + totalRevenue.toFixed(2);
}


function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.style.display = "block";
  setTimeout(() => toast.style.display = "none", 2500);
}

renderEvents();
renderBookings();
