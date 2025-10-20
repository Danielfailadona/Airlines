
const roundTripBtn = document.getElementById("roundTrip");
const oneWayBtn = document.getElementById("oneWay");
const returnDateField = document.getElementById("returnDateField");
const searchBtn = document.getElementById("searchFlight");

let selectedType = null;

// tig Handle Trip Type Toggle
roundTripBtn.onclick = () => selectTripType("Round Trip"); //<= do something on click
oneWayBtn.onclick = () => selectTripType("One Way");

function selectTripType(type) {
  selectedType = type;
  roundTripBtn.classList.remove("active"); //<= remove css clothes
  oneWayBtn.classList.remove("active");

  if (type === "Round Trip") {
    roundTripBtn.classList.add("active"); //<= add css clothes called "active"
    returnDateField.style.display = "block";
  } else {
    oneWayBtn.classList.add("active");
    returnDateField.style.display = "none"; //<= make invisible, block is visible
  }
}

// Search Button
searchBtn.onclick = () => { //do something on click but a lot
  const from = document.getElementById("from").value.trim();
  const to = document.getElementById("to").value.trim();
  const departDate = document.getElementById("departDate").value;
  const returnDate = document.getElementById("returnDate").value;
  const passengers = document.getElementById("passengers").value;

  if (!from || !to || !departDate || !selectedType || !passengers) {
    alert("Please fill out all required fields!");
    return;
  }

  if (from.toLowerCase() === to.toLowerCase()) {
    alert("Departure and destination cannot be the same!");
    return;
  }

  if (selectedType === "Round Trip" && !returnDate) {
    alert("Please select a return date for round trip!");
    return;
  }

  const flightData = { //pack these things in this packaging
    from,
    to,
    tripType: selectedType,
    departDate,
    returnDate: selectedType === "Round Trip" ? returnDate : null, // === valuetrue: valuefalse
    passengers: Number(passengers) //string to number converter
  };

  // Store data para Page 3
  localStorage.setItem("flightData", JSON.stringify(flightData)); // putIntoStorage.theItems("label",packItems(theItemsNeededToBePacked));

  // Redirect to Flight tab (Page 3)
  window.location.href = "../page3/page3.html"; //<a href=""> version for any tag
};

// E-Hide return date by default
returnDateField.style.display = "none";

// Prevent past date selection
const today = new Date().toISOString().split("T")[0]; // any date to ISO string converter, cut off the time
document.getElementById("departDate").min = today; // date blocker for preventing selecting past
document.getElementById("returnDate").min = today;