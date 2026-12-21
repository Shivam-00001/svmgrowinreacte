import SubHeader from '../components/SubHeader.jsx'
import { Link } from 'react-router-dom'

export default function EventEntertainment() {
  return (
    <>
<SubHeader />
<section className="section">
    <div className="container">
      <h1 className="section-title">Event Entertainment Services</h1>

<p className="section-desc">
Fireworks, cartoon characters, mascot shows, DJ setups,
magic performances, dance groups and complete event
entertainment solutions for all celebrations.
</p>


<div className="project-intro">
  <img src="/assets/Entertainment.png" className="intro-img" alt="service image" />

  <div className="intro-content">
  <span className="project-badge">Premium Event Entertainment Service</span>

  <h2>Make Every Event Fun, Colorful &amp; Memorable</h2>

  <p>
    We provide complete entertainment solutions for weddings,
    birthdays, school functions, corporate events and social
    gatherings. From fireworks and cartoon characters to DJ,
    magic shows and live performances, we bring excitement to
    every celebration.
  </p>

  <p>
    Our professional team ensures that guests of all ages enjoy
    a memorable experience with engaging performances and
    attractive event activities.
  </p>
</div>
</div>



<div className="project-stats">

  <div className="stat-card">
    <h2>50+</h2>
    <p>Entertainment Options</p>
  </div>

  <div className="stat-card">
    <h2>100+</h2>
    <p>Successful Events</p>
  </div>

  <div className="stat-card">
    <h2>24/7</h2>
    <p>Booking Support</p>
  </div>

  <div className="stat-card">
    <h2>100%</h2>
    <p>Fun Guaranteed</p>
  </div>

</div>



<div className="project-details">

  <h3>Entertainment Services We Provide</h3>

  <div className="poster-grid">

    <div className="poster-card">
      <h4>Fireworks Show</h4>
      <p>Beautiful fireworks for weddings and celebrations.</p>
    </div>

    <div className="poster-card">
      <h4>Cartoon Characters</h4>
      <p>Kids favorite cartoon mascots and characters.</p>
    </div>

    <div className="poster-card">
      <h4>Magic Show</h4>
      <p>Interactive magic performances for all ages.</p>
    </div>

    <div className="poster-card">
      <h4>Puppet Show</h4>
      <p>Fun puppet entertainment for children.</p>
    </div>

    <div className="poster-card">
      <h4>DJ Setup</h4>
      <p>Professional sound and music arrangements.</p>
    </div>

    <div className="poster-card">
      <h4>Dance Group</h4>
      <p>Special dance performances for events.</p>
    </div>

    <div className="poster-card">
      <h4>Live Anchor</h4>
      <p>Professional event hosting and crowd engagement.</p>
    </div>

    <div className="poster-card">
      <h4>Bubble Show</h4>
      <p>Colorful bubble effects loved by children.</p>
    </div>

  </div>

</div>



<div className="project-details">

  <h3>Popular Cartoon &amp; Mascot Characters</h3>

  <div className="tech-stack">

    <span>Mickey Mouse</span>
    <span>Minnie Mouse</span>
    <span>Chhota Bheem</span>
    <span>Motu Patlu</span>
    <span>Doraemon</span>
    <span>Shinchan</span>
    <span>Spider Man</span>
    <span>Superman</span>
    <span>Batman</span>
    <span>Princess Character</span>
    <span>Teddy Mascot</span>
    <span>Panda Mascot</span>

  </div>

</div>



<div className="project-details">

  <h3>Special Event Attractions</h3>

  <div className="poster-grid">

    <div className="poster-card">
      <h4>LED Dance Show</h4>
      <p>Modern LED costume performances.</p>
    </div>

    <div className="poster-card">
      <h4>Laser Show</h4>
      <p>Colorful laser effects and visuals.</p>
    </div>

    <div className="poster-card">
      <h4>Smoke Effects</h4>
      <p>Special stage smoke and entry effects.</p>
    </div>

    <div className="poster-card">
      <h4>Welcome Team</h4>
      <p>Professional guest welcome arrangements.</p>
    </div>

    <div className="poster-card">
      <h4>Dhol Party</h4>
      <p>Traditional dhol and celebration music.</p>
    </div>

    <div className="poster-card">
      <h4>Live Band</h4>
      <p>Musical performances for special events.</p>
    </div>

    <div className="poster-card">
      <h4>Horse Entry</h4>
      <p>Grand wedding and special event entries.</p>
    </div>

    <div className="poster-card">
      <h4>Camel Entry</h4>
      <p>Traditional themed event attractions.</p>
    </div>

  </div>

</div>



<div className="project-details">

  <h3>Booking Process</h3>

  <div className="process-grid">

    <div className="process-card">
      <span>01</span>
      <h4>Select Service</h4>
      <p>Choose entertainment options for your event.</p>
    </div>

    <div className="process-card">
      <span>02</span>
      <h4>Discuss Requirements</h4>
      <p>Share event details and preferences.</p>
    </div>

    <div className="process-card">
      <span>03</span>
      <h4>Confirm Booking</h4>
      <p>Reserve services for your event date.</p>
    </div>

    <div className="process-card">
      <span>04</span>
      <h4>Enjoy Event</h4>
      <p>Relax and enjoy the entertainment.</p>
    </div>

  </div>

</div>



<div className="project-details">

  <h3>Why Choose Our Entertainment Services?</h3>

  <ul>
    <li>Professional Event Team</li>
    <li>Affordable Packages</li>
    <li>Latest Entertainment Options</li>
    <li>Kids &amp; Family Friendly Activities</li>
    <li>Custom Event Planning</li>
    <li>Safe &amp; Reliable Arrangements</li>
    <li>Available For All Event Types</li>
    <li>Complete Event Support</li>
  </ul>

</div>



<div className="testimonial">

  <h3>Customer Feedback</h3>

  <p>
    "The cartoon characters, DJ setup and fireworks show
    were amazing. Guests loved every moment and the kids
    had an unforgettable experience."
  </p>

  <h4>— Happy Customer</h4>

</div>

      <div style={{ marginTop: '2rem' }}>
        <Link to="/#portfolio" className="btn primary">← Back to Portfolio</Link>
      </div>
    </div>
  </section>
<footer className="footer">
    <div className="container">
      <p>© 2025 SVM GroWin. All rights reserved.</p>
    </div>
  </footer>
    </>
  )
}
