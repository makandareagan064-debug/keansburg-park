
import { useState } from 'react'
import './App.css'
import Booking from './Booking.jsx'
import Admin from './Admin.jsx'
import VisitorCounter from './VisitorCounter.jsx';


function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <VisitorCounter />

      <nav className="navbar">

  <div className="logo">
    KEANSBURG <span>PARK</span>
  </div>

  {/* HAMBURGER BUTTON */}
  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    ☰
  </button>

  {/* NAVIGATION LINKS */}

  <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>

    <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>

    <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>

    <li><a href="#attractions" onClick={() => setMenuOpen(false)}>Attractions</a></li>

    <li><a href="#tickets" onClick={() => setMenuOpen(false)}>Tickets</a></li>

    <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a></li>

    <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>

    <li><a href="#restaurants">Restaurants</a></li>
    
    <li><a href="#entertainment">Entertainment</a></li>

  </ul>

  <a href="#booking" className="book-btn">
    Book Tickets
  </a>

</nav>

{/* HERO SECTION */}

<section className="hero" id="home">

  <div className="hero-content">

    <p className="hero-subtitle">
      ADVENTURE • FUN • EXCITEMENT
    </p>

    <h1>
      Experience The Magic Of Keansburg Park
    </h1>

    <p className="hero-description">
      Discover thrilling attractions, exciting entertainment
      and unforgettable memories with family and friends.
    </p>

    <a href="#attractions" className="hero-button">
      Explore Our Attractions
    </a>

  </div>

</section>


      {/* ABOUT SECTION */}

<section className="about-section" id="about">

  <div className="about-content">

    <p className="section-subtitle">DISCOVER OUR STORY</p>

    <h2>Welcome to Keansburg Park</h2>

    <p>
      Keansburg Park is a destination for adventure,
      entertainment and unforgettable family experiences.
      From exciting rides to relaxing family activities,
      there is something special for everyone.
    </p>

    <p>
      Whether you are visiting with friends or family,
      our park promises excitement, happiness and
      memories that last a lifetime.
    </p>

    <a href="#attractions" className="about-button">
      Discover More
    </a>

  </div>

</section>


            {/* ABOUT SECTION */}
      <section className="about" id="about">

        <div className="about-content">
          <p className="section-subtitle">DISCOVER OUR STORY</p>

          <h2>More Than Just a Park</h2>

          <p>
            Welcome to Keansburg Park, where excitement meets
            unforgettable memories. Discover thrilling rides,
            family-friendly attractions, delicious food and
            amazing entertainment.
          </p>

          <p>
            Whether you are visiting with friends, family or
            loved ones, there is something special waiting for you.
          </p>

          <a href="#attractions" className="primary-btn">
            Discover More
          </a>
        </div>

      </section>

      {/* ATTRACTIONS SECTION */}

<section className="attractions-section" id="attractions">

  <div className="section-heading">
    <p className="section-subtitle">EXPLORE THE PARK</p>
    <h2>Our Exciting Attractions</h2>
    <p>
      Discover exciting experiences designed for visitors
      of all ages.
    </p>
  </div>

  <div className="zones-container">

    <div className="zone-card">
      <div className="zone-content">
        <span>01</span>
        <h3>Thrill Rides</h3>
        <p>
          Experience exciting rides and unforgettable
          adventures for thrill seekers.
        </p>
      </div>
    </div>

    <div className="zone-card">
      <div className="zone-content">
        <span>02</span>
        <h3>Family Zone</h3>
        <p>
          Enjoy memorable activities and entertainment
          with your entire family.
        </p>
      </div>
    </div>

    <div className="zone-card">
      <div className="zone-content">
        <span>03</span>
        <h3>Water Adventures</h3>
        <p>
          Cool down and enjoy refreshing water activities
          and exciting experiences.
        </p>
      </div>
    </div>

    <div className="zone-card">
      <div className="zone-content">
        <span>04</span>
        <h3>Kids Adventure</h3>
        <p>
          A fun-filled environment with exciting
          activities for younger visitors.
        </p>
      </div>
    </div>

    <div className="zone-card">
      <div className="zone-content">
        <span>05</span>
        <h3>Adventure Games</h3>
        <p>
          Challenge yourself with exciting games
          and interactive activities.
        </p>
      </div>
    </div>

    <div className="zone-card">
      <div className="zone-content">
        <span>06</span>
        <h3>Relaxation Zone</h3>
        <p>
          Take a break and enjoy peaceful moments
          around the park.
        </p>
      </div>
    </div>

  </div>

</section>

{/* RESTAURANTS SECTION */}

<section className="restaurants-section" id="restaurants">

  <div className="section-heading">
    <p className="section-subtitle">TASTE THE EXPERIENCE</p>
    <h2>Restaurants & Dining</h2>
    <p>
      Enjoy delicious meals, refreshing drinks and tasty treats during your visit.
    </p>
  </div>

  <div className="restaurant-container">

    <div className="restaurant-card">

      <img
        src="/assets/images/grand-restaurant.jpg"
        alt="Park Family Restaurant"
      />

      <div className="restaurant-info">
        <span>01</span>
        <h3>Park Family Restaurant</h3>
        <p>
          Enjoy delicious meals and family-friendly dining in a welcoming environment.
        </p>
      </div>

    </div>

    <div className="restaurant-card">

      <img
        src="/assets/images/food-court.jpg"
        alt="Adventure Food Court"
      />

      <div className="restaurant-info">
        <span>02</span>
        <h3>Adventure Food Court</h3>
        <p>
          Grab quick meals, snacks and refreshments between your favourite attractions.
        </p>
      </div>

    </div>

    <div className="restaurant-card">

      <img
        src="/assets/images/sweet-treats.jpg"
        alt="Ice Cream and Sweet Treats"
      />

      <div className="restaurant-info">
        <span>03</span>
        <h3>Ice Cream & Treats</h3>
        <p>
          Enjoy delicious ice cream, sweet treats and refreshing desserts.
        </p>
      </div>

    </div>

    <div className="restaurant-card">

      <img
        src="/assets/images/adventure-cafe.jpg"
        alt="Park Refreshment Cafe"
      />

      <div className="restaurant-info">
        <span>04</span>
        <h3>Refreshment Corner</h3>
        <p>
          Take a break with cold drinks and refreshing beverages.
        </p>
      </div>

    </div>

  </div>

</section>




   {/* ATTRACTIONS SECTION */}

<section className="attractions" id="attractions">

  <div className="section-heading">
    <p className="section-subtitle">EXCITEMENT AWAITS</p>
    <h2>Explore Our Attractions</h2>
    <p>
      From thrilling rides to family adventures,
      there is something for everyone.
    </p>
  </div>

  <div className="attractions-container">

    <div className="attraction-card">

      <img
        src="/assets/images/gallery-rollercoaster.jpg"
        alt="Exciting roller coaster ride"
      />

      <h3>Thrill Rides</h3>

      <p>
        Experience exciting rides and unforgettable adventures
        for adrenaline lovers.
      </p>

    </div>

    <div className="attraction-card">

      <img
        src="/assets/images/gallery-ferriswheel.jpg"
        alt="Giant Ferris wheel"
      />

      <h3>Family Attractions</h3>

      <p>
        Enjoy wonderful activities and memorable moments
        with your family.
      </p>

    </div>

    <div className="attraction-card">

      <img
        src="/assets/images/gallery-waterpark.jpg"
        alt="Exciting waterpark attractions"
      />

      <h3>Water Adventures</h3>

      <p>
        Cool down and enjoy refreshing water activities
        and exciting experiences.
      </p>

    </div>

  </div>

</section>

{/* RESTAURANTS SECTION */}
<section className="restaurants" id="restaurants">

  <div className="section-heading">
    <p className="section-subtitle">TASTE THE FUN</p>
    <h2>Restaurants & Dining</h2>
    <p>
      Enjoy delicious meals, tasty snacks and refreshing drinks
      during your visit.
    </p>
  </div>

  <div className="restaurants-container">

    <div className="restaurant-card">
      <div className="restaurant-icon">🍔</div>
      <h3>Quick Bites</h3>
      <p>Enjoy burgers, fries and delicious snacks.</p>
    </div>

    <div className="restaurant-card">
      <div className="restaurant-icon">🍕</div>
      <h3>Family Dining</h3>
      <p>Relax and enjoy tasty meals with your loved ones.</p>
    </div>

    <div className="restaurant-card">
      <div className="restaurant-icon">🥤</div>
      <h3>Refreshments</h3>
      <p>Cool drinks and refreshing treats for everyone.</p>
    </div>

  </div>

</section>

{/* ENTERTAINMENT SECTION */}

<section className="entertainment-section" id="entertainment">

  <div className="section-heading">
    <p className="section-subtitle">FUN NEVER STOPS</p>
    <h2>Entertainment & Events</h2>
    <p>Enjoy unforgettable entertainment throughout your visit.</p>
  </div>

  <div className="entertainment-container">

    <div className="entertainment-card">

      <img
        src="/assets/images/live-concert.jpg"
        alt="Live music concert"
      />

      <div className="entertainment-info">
        <h3>Live Music Shows</h3>
        <p>Enjoy exciting musical performances and amazing sounds.</p>
      </div>

    </div>

    <div className="entertainment-card">

      <img
        src="/assets/images/parade.jpg"
        alt="Colourful park parade"
      />

      <div className="entertainment-info">
        <h3>Dance Performances</h3>
        <p>Experience energetic dance performances and live entertainment.</p>
      </div>

    </div>

    <div className="entertainment-card">

      <img
        src="/assets/images/family-shows.jpg"
        alt="Family entertainment show"
      />

      <div className="entertainment-info">
        <h3>Family Shows</h3>
        <p>Enjoy exciting performances and activities for the whole family.</p>
      </div>

    </div>

    <div className="entertainment-card">

      <img
        src="/assets/images/night-fireworks.jpg"
        alt="Night fireworks display"
      />

      <div className="entertainment-info">
        <h3>Special Events</h3>
        <p>Celebrate memorable occasions with exciting park activities.</p>
      </div>

    </div>

  </div>

</section>

{/* TICKETS SECTION */}

<section className="tickets-section" id="tickets">

  <div className="section-heading">
    <p className="section-subtitle">PLAN YOUR VISIT</p>
    <h2>Tickets & Pricing</h2>
    <p>Choose your preferred ticket and enjoy an unforgettable experience.</p>
  </div>

  <div className="ticket-container">

    <div className="ticket-card">
      <h3>Child Ticket</h3>
      <h2>UGX 25,000</h2>
      <p>Perfect for our younger visitors.</p>

      <ul>
        <li>Park entrance</li>
        <li>Kids activities</li>
        <li>Family entertainment</li>
      </ul>

      <a href="#booking" className="ticket-button">Book Now</a>
    </div>

    <div className="ticket-card featured-ticket">
      <span className="popular-label">MOST POPULAR</span>
      <h3>Standard Ticket</h3>
      <h2>UGX 50,000</h2>
      <p>Enjoy a full day of adventure.</p>

      <ul>
        <li>Park entrance</li>
        <li>Selected attractions</li>
        <li>Live entertainment</li>
        <li>Family activities</li>
      </ul>

      <a href="#booking" className="ticket-button">Book Now</a>
    </div>

    <div className="ticket-card">
      <h3>VIP Ticket</h3>
      <h2>UGX 100,000</h2>
      <p>Enjoy an enhanced park experience.</p>

      <ul>
        <li>Park entrance</li>
        <li>Priority access</li>
        <li>VIP relaxation area</li>
        <li>Premium experiences</li>
      </ul>

      <a href="#booking" className="ticket-button">Book Now</a>
    </div>

  </div>

  <p className="ticket-note">
    Note: These are proposed demonstration prices for the student project.
  </p>

</section>


{/* ENTERTAINMENT SECTION */}
<section className="entertainment" id="entertainment">

  <div className="section-heading">
    <p className="section-subtitle">MORE FUN, MORE MEMORIES</p>
    <h2>Entertainment & Shows</h2>
    <p>
      Enjoy exciting performances and unforgettable experiences.
    </p>
  </div>

  <div className="entertainment-container">

    <div className="entertainment-card">
      <div className="entertainment-icon">🎤</div>
      <h3>Live Performances</h3>
      <p>Enjoy exciting live shows and musical performances.</p>
    </div>

    <div className="entertainment-card">
      <div className="entertainment-icon">🎆</div>
      <h3>Special Events</h3>
      <p>Celebrate special occasions with exciting park events.</p>
    </div>

    <div className="entertainment-card">
      <div className="entertainment-icon">🎭</div>
      <h3>Family Shows</h3>
      <p>Enjoy entertaining performances suitable for all ages.</p>
    </div>

  </div>

</section>

{/* TICKETS SECTION */}
<section className="tickets" id="tickets">

  <div className="section-heading">
    <p className="section-subtitle">PLAN YOUR VISIT</p>
    <h2>Tickets & Prices</h2>
    <p>Choose your ticket and get ready for an unforgettable adventure.</p>
  </div>

  <div className="tickets-container">

    <div className="ticket-card">
      <h3>Child Ticket</h3>
      <h2>shs 25000</h2>
      <p>For young adventurers.</p>
      <ul>
        <li>Access to kids attractions</li>
        <li>Family entertainment</li>
        <li>Fun activities</li>
      </ul>
      <a href="#booking" className="ticket-btn">Book Now</a>
    </div>

    <div className="ticket-card featured">
      <span className="popular-label">POPULAR</span>
      <h3>Adult Ticket</h3>
      <h2>shs 40000</h2>
      <p>For adventure lovers.</p>
      <ul>
        <li>Access to park attractions</li>
        <li>Live entertainment</li>
        <li>Full-day adventure</li>
      </ul>
      <a href="#booking" className="ticket-btn">Book Now</a>
    </div>

    <div className="ticket-card">
      <h3>Family Package</h3>
      <h2>shs 100000</h2>
      <p>Enjoy the adventure together.</p>
      <ul>
        <li>Family park access</li>
        <li>Family entertainment</li>
        <li>Special family experience</li>
      </ul>
      <a href="#booking" className="ticket-btn">Book Now</a>
    </div>

  </div>

</section>

{/* ONLINE BOOKING SECTION */}
<Booking />-

{/* GALLERY SECTION */}

<section className="gallery" id="gallery">

  <div className="section-heading">
    <p className="section-subtitle">CAPTURE THE MOMENTS</p>
    <h2>Our Park Gallery</h2>
    <p>Explore the excitement, beauty and unforgettable experiences.</p>
  </div>

  <div className="gallery-container">

    <div className="gallery-item">
      <img
        src="/assets/images/gallery-ferriswheel.jpg"
        alt="Beautiful Ferris wheel"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/assets/images/gallery-fireworks.jpg"
        alt="Colourful fireworks display"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/assets/images/gallery-gardens.jpg"
        alt="Beautiful park gardens"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/assets/images/gallery-mansion.jpg"
        alt="Beautiful park mansion"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/assets/images/gallery-rollercoaster.jpg"
        alt="Exciting roller coaster"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/assets/images/gallery-waterpark.jpg"
        alt="Park water attractions"
      />
    </div>

  </div>

</section>
{/* CONTACT SECTION */}
<section className="contact" id="contact">

  <div className="section-heading">
    <p className="section-subtitle">GET IN TOUCH</p>
    <h2>Contact Us</h2>
    <p>Have questions? We'd love to hear from you.</p>
  </div>

  <div className="contact-container">

    <div className="contact-info">

      <h3>Let's Talk!</h3>

      <p>📍 Location: Uganda</p>
      <p>📞 Phone: +256 791492525</p>
      <p>✉️ Email: info@keansburgpark.com</p>

      <p className="contact-message">
        Contact our team for enquiries, bookings and visitor information.
      </p>

    </div>

    <form className="contact-form">

      <input
        type="text"
        placeholder="Your Name"
        required
      />

      <input
        type="email"
        placeholder="Your Email"
        required
      />

      <input
        type="text"
        placeholder="Subject"
        required
      />

      <textarea
        placeholder="Write your message..."
        rows="5"
        required
      ></textarea>

      <button type="submit" className="contact-submit">
        Send Message
      </button>

    </form>

  </div>

</section>


{/* VISITOR REVIEWS SECTION */}
<section className="reviews" id="reviews">

  <div className="section-heading">
    <p className="section-subtitle">HAPPY VISITORS</p>
    <h2>What Our Visitors Say</h2>
    <p>Discover the experiences and memories shared by our visitors.</p>
  </div>

  <div className="reviews-container">

    <div className="review-card">
      <div className="review-stars">★★★★★</div>
      <p>
        "We had an amazing experience! The attractions were exciting
        and the atmosphere was wonderful."
      </p>
      <h3>Sarah M.</h3>
      <span>Family Visitor</span>
    </div>

    <div className="review-card">
      <div className="review-stars">★★★★★</div>
      <p>
        "A fantastic place to spend time with friends and family.
        Definitely worth visiting!"
      </p>
      <h3>James K.</h3>
      <span>Park Visitor</span>
    </div>

    <div className="review-card">
      <div className="review-stars">★★★★★</div>
      <p>
        "The entertainment and activities made our visit memorable.
        We are looking forward to coming back."
      </p>
      <h3>Linda A.</h3>
      <span>Regular Visitor</span>
    </div>

  </div>

</section>
{/* ADMIN DASHBOARD */}
<Admin />

<VisitorCounter />


{/* FOOTER SECTION */}
<footer className="footer">

  <div className="footer-container">

    <div className="footer-about">
      <h2>KEANSBURG <span>PARK</span></h2>
      <p>
        Adventure, fun and unforgettable memories.
        Experience exciting attractions and create
        special moments with family and friends.
      </p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#attractions">Attractions</a>
      <a href="#restaurants">Restaurants</a>
      <a href="#tickets">Tickets</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-contact">
      <h3>Contact Information</h3>
      <p>📍 Uganda</p>
      <p>📞 +256 791492525</p>
      <p>✉️ info@keansburgpark.com</p>
    </div>

    <div className="footer-social">
      <h3>Follow Us</h3>
      <a href="#facebook">Facebook</a>
      <a href="#instagram">Instagram</a>
      <a href="#youtube">YouTube</a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>
      © {new Date().getFullYear()} Keansburg Park.
      All Rights Reserved.
    </p>
  </div>

</footer>
    </>
  )
}

export default App