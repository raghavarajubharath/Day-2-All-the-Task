// =====================================
//      MOVIE TICKET BOOKING SYSTEM
// =====================================

// Customer Name
let customerName = prompt("Enter Customer Name");

// Movie Object
let movie = {
    movieName: "Mater",
    theatre: "AMB Cinemas",
    ticketPrice: 500
};

// Available Movies Array
let movies = [
    "Mater",
    "Baahubali",
    "Saalar",
    "Raja Saab",
    "Saaho"
];

// Number of Tickets
let ticketCount = 4;

// Bill Calculation
let totalAmount = movie.ticketPrice * ticketCount;

// Confirm Booking
let bookingStatus = confirm("Do you want to book the tickets?");

// Ternary Operator
let status = bookingStatus
    ? "Booking Confirmed"
    : "Booking Cancelled";

// Alert Message
alert(`Welcome ${customerName}`);

// Console Methods
console.log("Movie Booking Portal Loaded Successfully");
console.warn("Please verify booking details");
console.error("Sample Error Message");

// Final Output
console.log(`
====================================
      MOVIE TICKET BOOKING
====================================

Customer Name : ${customerName}

Movie Name    : ${movie.movieName}

Theatre       : ${movie.theatre}

Ticket Price  : ₹${movie.ticketPrice}

Tickets       : ${ticketCount}

Total Amount  : ₹${totalAmount}

Available Movies :
${movies.join(", ")}

Booking Status : ${status}

====================================
`);