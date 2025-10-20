
// take data gikan page2
const bookingData = JSON.parse(localStorage.getItem("flightData") || localStorage.getItem("ticketData")); //get data from package, find the other one if empty
if (!bookingData) {
  document.body.innerHTML = "<h2 style='color:red;text-align:center;'>No booking data found! Please go back.</h2>";
  throw new Error("No booking data found."); //pag break, now say the message
}

const route = `${bookingData.from} - ${bookingData.to}`;

const flights = [
  { flightNo: "5J 560", time: "08:00 AM", hours: "1h 20m", price: 2200, seats: 20, fare: "Promo Fare" },
  { flightNo: "5J 700", time: "02:00 PM", hours: "1h 40m", price: 3000, seats: 15, fare: "Regular Fare" },
  { flightNo: "5J 321", time: "06:00 PM", hours: "1h 30m", price: 2600, seats: 10, fare: "Special Discount" }
];

// Display ang mga flights sa table
const tbody = document.querySelector("#flightTable tbody"); //go to city flightTable, shop tbody
flights.forEach(f => { //box.forEach(foodTag=> {foodTag.foodBrand});

  const tr = document.createElement("tr"); //create a row
  tr.innerHTML = `
    <td>${f.flightNo}</td>
    <td>${route}</td>
    <td>${bookingData.departDate || bookingData.departure}</td>
    <td>${f.time}</td>
    <td>${f.hours}</td>
    <td>${f.price.toLocaleString()}</td>
    <td>${f.seats}</td>
    <td>${f.fare}</td> 
    <td><button onclick="selectFlight('${f.flightNo}', ${f.price}, '${f.fare}', '${f.time}', '${f.hours}')">Select</button></td> 
  `;
  tbody.appendChild(tr); // (tbody) family takes inside (tr) child
});

function showSection(id) {
  document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Flight selection
function selectFlight(no, price, fare, time, hours) { //kuha-a mga data from all this stuff
  Object.assign(bookingData, { //<= Data merger
    flightNo: no, 
    price, 
    fare, 
    time, 
    hours, 
    total: price * bookingData.passengers 
  });
  showSection("passenger"); // Reveal ang passenger section
}

// Passenger form
document.getElementById("passengerForm").addEventListener("submit", e => {
  e.preventDefault();
  Object.assign(bookingData, {
    name: document.getElementById("pname").value,
    email: document.getElementById("pemail").value,
    age: document.getElementById("page").value
  });
  showSummary();
  showSection("summary");
});

// Show ang summary
function showSummary() {
  const s = bookingData;
  document.getElementById("summaryDetails").innerHTML = `
    <p><strong>Flight No:</strong> ${s.flightNo}</p>
    <p><strong>Route:</strong> ${route}</p>
    <p><strong>Date:</strong> ${s.departDate || s.departure}</p>
    <p><strong>Time:</strong> ${s.time}</p>
    <p><strong>Travel Hours:</strong> ${s.hours}</p>
    <p><strong>Fare Type:</strong> ${s.fare}</p>
    <p><strong>Passengers:</strong> ${s.passengers}</p>
    <hr>
    <p> Price per Passenger:</strong> ₱${s.price.toLocaleString()}</p> 
    <p><strong>Total Price:</strong> ₱${s.total.toLocaleString()}</p>
    <hr>
    <p><strong>Name:</strong> ${s.name}</p>
    <p><strong>Email:</strong> ${s.email}</p>
    <p><strong>Age:</strong> ${s.age}</p>
  `; 
//toLocaleString() = thousand separator (1,000)
//strong = highlighter & label as important
}

function bookNow() {
  alert(`Booking Confirmed!\nFlight: ${bookingData.flightNo}\nTotal: ₱${bookingData.total.toLocaleString()}`);
  localStorage.removeItem("flightData");
  localStorage.removeItem("ticketData");
  window.location.href = "../first-page/first-page.html";
}