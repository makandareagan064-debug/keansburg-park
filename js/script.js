


// KEANSBURG PARK WEBSITE

console.log("Welcome to Keansburg Park!");

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// ONLINE TICKET BOOKING

const ticketType = document.getElementById("ticketType");
const ticketQuantity = document.getElementById("ticketQuantity");
const totalPrice = document.getElementById("totalPrice");
const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

function calculateTotal() {
    const price = Number(ticketType.value);
    const quantity = Number(ticketQuantity.value);

    const total = price * quantity;

    totalPrice.textContent =
        "UGX " + total.toLocaleString("en-UG");
}

ticketType.addEventListener("change", calculateTotal);
ticketQuantity.addEventListener("input", calculateTotal);

// SET MINIMUM VISIT DATE TO TODAY
const visitDateInput = document.getElementById("visitDate");

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

visitDateInput.min = localDate;

// SAVE BOOKINGS
bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const date = visitDateInput.value;

    const price = Number(ticketType.value);
    const quantity = Number(ticketQuantity.value);

    if (!name || !email || !date || !price) {
        bookingMessage.textContent =
            "Please complete all booking details.";
        return;
    }

    if (date < localDate) {
        bookingMessage.textContent =
            "Please select a valid future visit date.";
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        bookingMessage.textContent =
            "Please select between 1 and 20 tickets.";
        return;
    }

    const total = price * quantity;

    const bookingReference = "KP-" + Date.now();

    const booking = {
        reference: bookingReference,
        visitorName: name,
        visitorEmail: email,
        ticketPrice: price,
        quantity: quantity,
        visitDate: date,
        totalAmount: total,
        bookingDate: new Date().toISOString()
    };

    // GET EXISTING BOOKINGS
    let bookings = [];

    try {
        bookings = JSON.parse(
            localStorage.getItem("keansburgBookings")
        ) || [];
    } catch (error) {
        console.error("Error loading bookings:", error);
    }

    // ADD NEW BOOKING
    bookings.push(booking);

    // SAVE TO LOCAL STORAGE
    localStorage.setItem(
        "keansburgBookings",
        JSON.stringify(bookings)
    );

    // DISPLAY CONFIRMATION
    bookingMessage.textContent =
        "Thank you, " + name +
        "! Your booking has been received. " +
        "Reference: " + bookingReference +
        ". Total: UGX " + total.toLocaleString("en-UG");

    bookingForm.reset();

    totalPrice.textContent = "UGX 0";

});



// GALLERY IMAGE LIGHTBOX

const galleryItems = document.querySelectorAll(".gallery-item");
const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryItems.forEach(function(item) {
    item.addEventListener("click", function() {
        const image = item.querySelector("img");

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        imageLightbox.classList.add("active");
    });
});

closeLightbox.addEventListener("click", function() {
    imageLightbox.classList.remove("active");
});

imageLightbox.addEventListener("click", function(event) {
    if (event.target === imageLightbox) {
        imageLightbox.classList.remove("active");
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        imageLightbox.classList.remove("active");
    }
});

// CONTACT FORM

const contactForm = document.getElementById("contactForm");
const contactResponse = document.getElementById("contactResponse");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const visitorName = document.getElementById("contactName").value;

    contactResponse.textContent =
        "Thank you, " + visitorName +
        "! Your message has been received in this demonstration.";

    contactForm.reset();
});

// VISITOR REVIEWS FUNCTIONALITY

const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {
    reviewForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("reviewName").value;
        const rating = document.getElementById("reviewRating").value;
        const comment = document.getElementById("reviewComment").value;

        const newReviews = document.getElementById("newReviews");

        const review = document.createElement("div");
        review.classList.add("new-review");

        const stars = "★".repeat(Number(rating)) +
                      "☆".repeat(5 - Number(rating));

        const heading = document.createElement("h4");
        heading.textContent = name;

        const ratingText = document.createElement("p");
        ratingText.textContent = stars;
        ratingText.style.color = "#ffc107";

        const commentText = document.createElement("p");
        commentText.textContent = comment;

        review.appendChild(heading);
        review.appendChild(ratingText);
        review.appendChild(commentText);

        newReviews.prepend(review);

        reviewForm.reset();
    });
}
// AUTOMATIC COPYRIGHT YEAR

const copyrightYear = document.getElementById("copyrightYear");

if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
}

// Display Uganda Date and Time

function updateParkDateTime() {
    const now = new Date();

    const ugandaTime = new Date(
        now.toLocaleString("en-US", {
            timeZone: "Africa/Kampala"
        })
    );

    document.getElementById("park-date").textContent =
        new Intl.DateTimeFormat("en-UG", {
            timeZone: "Africa/Kampala",
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }).format(now);

    document.getElementById("park-time").textContent =
        new Intl.DateTimeFormat("en-UG", {
            timeZone: "Africa/Kampala",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        }).format(now);
}

updateParkDateTime();

setInterval(updateParkDateTime, 1000);

// Keansburg Park Visitor Counter

let visitors = localStorage.getItem("keansburgVisitors");

if (visitors === null) {
    visitors = 1;
} else {
    visitors = parseInt(visitors) + 1;
}

localStorage.setItem("keansburgVisitors", visitors);

document.getElementById("visitor-count").textContent = visitors;