// KEANSBURG PARK ADMIN DASHBOARD

// GET HTML ELEMENTS
const totalBookings = document.getElementById("totalBookings");
const totalTickets = document.getElementById("totalTickets");
const totalRevenue = document.getElementById("totalRevenue");
const bookingTable = document.getElementById("bookingTable");
const searchBooking = document.getElementById("searchBooking");

// GET BOOKINGS FROM LOCAL STORAGE
function getBookings() {
    try {
        return JSON.parse(localStorage.getItem("keansburgBookings")) || [];
    } catch (error) {
        console.error("Could not load bookings:", error);
        return [];
    }
}

// FORMAT CURRENCY
function formatCurrency(amount) {
   return "UGX " + Number(amount).toLocaleString("en-UG");
}

// UPDATE DASHBOARD SUMMARY
function updateDashboard(bookings) {
    const bookingsCount = bookings.length;

    const ticketsCount = bookings.reduce(function(total, booking) {
        return total + Number(booking.quantity || 0);
    }, 0);

    const revenue = bookings.reduce(function(total, booking) {
        return total + Number(booking.totalAmount || 0);
    }, 0);

    totalBookings.textContent = bookingsCount;
    totalTickets.textContent = ticketsCount;
    totalRevenue.textContent = formatCurrency(revenue);
}

// DISPLAY BOOKING RECORDS
function displayBookings(bookings) {
    bookingTable.innerHTML = "";

    if (bookings.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No booking records found.";
        cell.style.textAlign = "center";

        row.appendChild(cell);
        bookingTable.appendChild(row);

        return;
    }

    bookings.forEach(function(booking) {
        const row = document.createElement("tr");

        const details = [
            booking.reference,
            booking.visitorName,
            booking.visitDate,
            booking.quantity,
            formatCurrency(booking.totalAmount)
        ];

        details.forEach(function(detail) {
            const cell = document.createElement("td");
            cell.textContent = detail ?? "";
            row.appendChild(cell);
        });

        // DELETE BUTTON
        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-booking");

        deleteButton.addEventListener("click", function() {
            deleteBooking(booking.reference);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        bookingTable.appendChild(row);
    });
}

// DELETE A BOOKING
function deleteBooking(reference) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) {
        return;
    }

    let bookings = getBookings();

    bookings = bookings.filter(function(booking) {
        return booking.reference !== reference;
    });

    localStorage.setItem(
        "keansburgBookings",
        JSON.stringify(bookings)
    );

    loadDashboard();

    alert("Booking deleted successfully.");
}

// SEARCH BOOKINGS
searchBooking.addEventListener("input", function() {
    const searchValue = searchBooking.value.toLowerCase();

    const bookings = getBookings();

    const filteredBookings = bookings.filter(function(booking) {
        return (
            String(booking.visitorName || "")
                .toLowerCase()
                .includes(searchValue) ||
            String(booking.reference || "")
                .toLowerCase()
                .includes(searchValue)
        );
    });

    displayBookings(filteredBookings);
});

// LOAD DASHBOARD
function loadDashboard() {
    const bookings = getBookings();

    updateDashboard(bookings);
    displayBookings(bookings);
    generateReports();
}

// INITIALISE DASHBOARD
loadDashboard();

console.log("Keansburg Park Admin Dashboard loaded successfully!");

// ADMIN SIDEBAR NAVIGATION

const sidebarLinks = document.querySelectorAll(".sidebar-link");

sidebarLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        // Ignore external website links
        if (link.getAttribute("href").startsWith("index.html")) {
            return;
        }

        // Remove active class from all links
        sidebarLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        // Add active class to selected link
        link.classList.add("active");

    });

});

// =================================
// BOOKING REPORTS AND ANALYTICS
// =================================

function generateReports() {

    const bookings = getBookings();

    const today = new Date();

    const todayDate = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Africa/Kampala",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(today);

    let totalRevenue = 0;
    let upcoming = 0;
    let completed = 0;

    bookings.forEach(function(booking) {

        totalRevenue += Number(booking.totalAmount || 0);

        if (booking.visitDate > todayDate) {
            upcoming++;
        } else {
            completed++;
        }

    });

    const average = bookings.length > 0
        ? totalRevenue / bookings.length
        : 0;

    document.getElementById("averageBooking").textContent =
        formatCurrency(Math.round(average));

    document.getElementById("upcomingVisits").textContent =
        upcoming;

    document.getElementById("completedBookings").textContent =
        completed;

    document.getElementById("reportMessage").textContent =
        "Keansburg Park has received " + bookings.length +
        " bookings, with total booking value of " +
        formatCurrency(totalRevenue) +
        ". There are " + upcoming +
        " upcoming visits.";
}

// RUN REPORTS

generateReports();